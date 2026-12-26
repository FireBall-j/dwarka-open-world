import * as THREE from 'three';
import { POIS, ROAD_SEGMENTS, getWalkableHeight } from '../config.js';

// GPS Route Ribbon + Minimap Canvas Renderer + Compass Strip
export function createGPSSystem(scene) {
  let targetPoi = null;

  // 3D glowing golden route arrow ribbon from player to target POI
  const lineMat = new THREE.LineBasicMaterial({ color: '#f0b842', linewidth: 2, transparent: true, opacity: 0.9 });
  const lineGeo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3()]);
  const gpsLine = new THREE.Line(lineGeo, lineMat);
  gpsLine.visible = false;
  scene.add(gpsLine);

  const marker = new THREE.Mesh(
    new THREE.ConeGeometry(1.1, 2.8, 6),
    new THREE.MeshBasicMaterial({ color: '#f0b842', transparent: true, opacity: 0.85 })
  );
  marker.rotation.x = Math.PI;
  marker.visible = false;
  scene.add(marker);

  const miniCanvas = document.getElementById('minimap');
  const miniCtx = miniCanvas ? miniCanvas.getContext('2d') : null;
  const compassEl = document.getElementById('compass-markers');
  const distEl = document.getElementById('hud-gps-dist');

  function setTarget(poiId) {
    targetPoi = POIS.find(p => p.id === poiId) || null;
    if (!targetPoi) {
      gpsLine.visible = false;
      marker.visible = false;
      if (distEl) distEl.style.display = 'none';
    }
    return targetPoi;
  }

  function update(elapsed, playerPos, camYaw, discoveredPois) {
    // 3D GPS line
    if (targetPoi) {
      const dist = Math.hypot(targetPoi.x - playerPos.x, targetPoi.z - playerPos.z);
      if (dist < targetPoi.radius * 0.7) {
        setTarget(null);
      } else {
        const pts = [];
        for (let i = 0; i <= 14; i++) {
          const t = i / 14;
          const x = THREE.MathUtils.lerp(playerPos.x, targetPoi.x, t);
          const z = THREE.MathUtils.lerp(playerPos.z, targetPoi.z, t);
          pts.push(new THREE.Vector3(x, Math.max(0.5, getWalkableHeight(x, z)) + 0.22, z));
        }
        gpsLine.geometry.setFromPoints(pts);
        gpsLine.visible = true;
        marker.visible = true;
        marker.position.set(targetPoi.x, getWalkableHeight(targetPoi.x, targetPoi.z) + 12 + Math.sin(elapsed * 3) * 1.4, targetPoi.z);
        if (distEl) {
          distEl.style.display = 'inline';
          distEl.textContent = ` · GPS ${Math.round(dist)}m`;
        }
      }
    }

    // Minimap render (north-up top-down around player)
    if (miniCtx && miniCanvas) {
      const w = miniCanvas.width, h = miniCanvas.height;
      const scale = 0.28; // pixels per meter
      miniCtx.fillStyle = '#223842'; // Arabian Sea base
      miniCtx.fillRect(0, 0, w, h);

      const toM = (wx, wz) => [w * 0.5 + (wx - playerPos.x) * scale, h * 0.5 + (wz - playerPos.z) * scale];

      // Landmass rough polygon (east of coast)
      miniCtx.fillStyle = '#5f5b4d';
      const [lx, ly] = toM(-105, -260);
      miniCtx.fillRect(lx, ly, 450 * scale, 520 * scale);
      // Bet Dwarka island
      const [bx, by] = toM(-335, -365);
      miniCtx.beginPath(); miniCtx.arc(bx, by, 72 * scale, 0, Math.PI * 2); miniCtx.fill();
      // Gomti Creek strip
      miniCtx.fillStyle = '#223842';
      const [gx, gy] = toM(-130, 56);
      miniCtx.fillRect(gx, gy, 290 * scale, 26 * scale);

      // Roads
      miniCtx.strokeStyle = '#999284';
      miniCtx.lineWidth = 2.4;
      for (const s of ROAD_SEGMENTS) {
        const [x1, y1] = toM(s.x1, s.z1);
        const [x2, y2] = toM(s.x2, s.z2);
        miniCtx.beginPath(); miniCtx.moveTo(x1, y1); miniCtx.lineTo(x2, y2); miniCtx.stroke();
      }

      // POIs
      for (const p of POIS) {
        const [px, py] = toM(p.x, p.z);
        if (px < -6 || px > w + 6 || py < -6 || py > h + 6) continue;
        miniCtx.fillStyle = (targetPoi && targetPoi.id === p.id) ? '#ffdd66'
          : (discoveredPois.includes(p.id) ? '#d8ae6a' : '#d2d0c8');
        miniCtx.beginPath(); miniCtx.arc(px, py, (targetPoi && targetPoi.id === p.id) ? 4.2 : 2.7, 0, Math.PI * 2); miniCtx.fill();
      }

      // GPS dashed line on minimap
      if (targetPoi) {
        const [tx, ty] = toM(targetPoi.x, targetPoi.z);
        miniCtx.strokeStyle = '#f0c554';
        miniCtx.lineWidth = 1.6;
        miniCtx.setLineDash([4, 3]);
        miniCtx.beginPath(); miniCtx.moveTo(w * 0.5, h * 0.5); miniCtx.lineTo(tx, ty); miniCtx.stroke();
        miniCtx.setLineDash([]);
      }

      // Player triangle facing camera forward
      miniCtx.save();
      miniCtx.translate(w * 0.5, h * 0.5);
      miniCtx.rotate(-camYaw);
      miniCtx.fillStyle = '#fff';
      miniCtx.beginPath();
      miniCtx.moveTo(0, -6);
      miniCtx.lineTo(4.5, 5);
      miniCtx.lineTo(-4.5, 5);
      miniCtx.closePath();
      miniCtx.fill();
      miniCtx.restore();
    }

    // Compass strip (N/E/S/W + active GPS target)
    if (compassEl) {
      const cardinals = [
        { lbl: 'N', ang: 0 },
        { lbl: 'E', ang: Math.PI / 2 },
        { lbl: 'S', ang: Math.PI },
        { lbl: 'W', ang: -Math.PI / 2 },
      ];
      let html = '';
      // Forward angle from -Z (North = 0, West = +pi/2 in Three camYaw)
      const heading = -camYaw;
      const place = (lbl, worldAng, cls = '') => {
        let diff = worldAng - heading;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        if (Math.abs(diff) > 1.35) return;
        const pct = 50 + (diff / 1.35) * 48;
        html += `<span class="${cls}" style="left:${pct.toFixed(1)}%">${lbl}</span>`;
      };
      for (const c of cardinals) place(c.lbl, c.ang);
      if (targetPoi) {
        const pAng = Math.atan2(targetPoi.x - playerPos.x, -(targetPoi.z - playerPos.z));
        place('★', pAng, 'c-poi');
      }
      compassEl.innerHTML = html;
    }
  }

  return { setTarget, getTarget: () => targetPoi, update };
}

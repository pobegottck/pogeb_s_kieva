import * as THREE from 'three';

const g = window.__game;
const { state, scene, camera, renderer } = g;

// ===== ГРУППА АКТ 2 =====
const act2 = new THREE.Group();
act2.visible = false;
scene.add(act2);

// дорога
const road = new THREE.Mesh(
  new THREE.PlaneGeometry(9, 120),
  new THREE.MeshStandardMaterial({ color: 0x5c626a, roughness: 0.95 })
);
road.rotation.x = -Math.PI / 2;
road.position.set(0, 0.01, -40);
road.receiveShadow = true;
act2.add(road);

const lineMat = new THREE.MeshStandardMaterial({ color: 0xe0e0e0 });
for (let i = 0; i < 30; i++) {
  const l = new THREE.Mesh(new THREE.PlaneGeometry(0.35, 2), lineMat);
  l.rotation.x = -Math.PI / 2;
  l.position.set(0, 0.02, -2 - i * 4);
  act2.add(l);
}

// укрытия вдоль дороги
const coverMat = new THREE.MeshStandardMaterial({ color: 0x70767f, roughness: 0.9 });
const covers = [];
const coverPos = [
  [-4, -10], [4, -16], [-4, -24], [4, -32],
  [-4, -40], [4, -48], [-4, -56], [4, -64],
];
for (const [x, z] of coverPos) {
  const c = new THREE.Mesh(new THREE.BoxGeometry(2.5, 1.8, 1.6), coverMat);
  c.position.set(x, 0.9, z);
  c.castShadow = true; c.receiveShadow = true;
  act2.add(c);
  covers.push(c);
}

// свет на дороге
const roadLight = new THREE.DirectionalLight(0xfff2d8, 1.2);
roadLight.position.set(-8, 22, 10);
act2.add(roadLight);
act2.add(new THREE.HemisphereLight(0xcfe4ff, 0x404040, 0.9));

// ===== БУСИК ТЦК =====
const van = new THREE.Group();
const vanBody = new THREE.Mesh(
  new THREE.BoxGeometry(2.2, 1.6, 4.2),
  new THREE.MeshStandardMaterial({ color: 0x27408b, roughness: 0.7 })
);
vanBody.position.y = 1.0; vanBody.castShadow = true; van.add(vanBody);
const vanCab = new THREE.Mesh(
  new THREE.BoxGeometry(2.1, 1.0, 1.4),
  new THREE.MeshStandard

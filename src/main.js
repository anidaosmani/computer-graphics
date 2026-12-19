
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import './style.css';



const scene = new THREE.Scene();
scene.background = new THREE.Color(0xdedbd4);


const camera = new THREE.PerspectiveCamera(
    50,
    window.innerWidth / window.innerHeight,
    0.1,
    100
);

camera.position.set(8, 6, 10);



const renderer = new THREE.WebGLRenderer({
    antialias: true
});

renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.1;

document.body.appendChild(renderer.domElement);


const controls = new OrbitControls(camera, renderer.domElement);

controls.enableDamping = true;
controls.target.set(0, 1.2, 0);
controls.minDistance = 3;
controls.maxDistance = 20;
controls.maxPolarAngle = Math.PI / 2.02;



const ambientLight = new THREE.AmbientLight(0xffffff, 1.5);
scene.add(ambientLight);

const sunlight = new THREE.DirectionalLight(0xfff0d8, 2.5);

sunlight.position.set(4, 8, 5);
sunlight.castShadow = true;
sunlight.shadow.mapSize.set(2048, 2048);

scene.add(sunlight);


const floorMaterial = new THREE.MeshStandardMaterial({
    color: 0xb58a60,
    roughness: 0.8
});

const wallMaterial = new THREE.MeshStandardMaterial({
    color: 0xe9dfd2,
    roughness: 0.9
});

const woodMaterial = new THREE.MeshStandardMaterial({
    color: 0x9b704b,
    roughness: 0.8
});


const floor = new THREE.Mesh(
    new THREE.BoxGeometry(10, 0.2, 10),
    floorMaterial
);

floor.position.y = -0.1;
floor.receiveShadow = true;
scene.add(floor);




const backWall = new THREE.Mesh(
    new THREE.BoxGeometry(10, 4, 0.2),
    wallMaterial
);

backWall.position.set(0, 2, -5);
backWall.receiveShadow = true;
scene.add(backWall);


const leftWall = new THREE.Mesh(
    new THREE.BoxGeometry(0.2, 4, 10),
    wallMaterial
);

leftWall.position.set(-5, 2, 0);
leftWall.receiveShadow = true;
scene.add(leftWall);



const backBaseboard = new THREE.Mesh(
    new THREE.BoxGeometry(10, 0.15, 0.08),
    woodMaterial
);

backBaseboard.position.set(0, 0.075, -4.88);
scene.add(backBaseboard);

const leftBaseboard = new THREE.Mesh(
    new THREE.BoxGeometry(0.08, 0.15, 10),
    woodMaterial
);

leftBaseboard.position.set(-4.88, 0.075, 0);
scene.add(leftBaseboard);


const carpet = new THREE.Mesh(
    new THREE.BoxGeometry(5, 0.04, 4),
    new THREE.MeshStandardMaterial({
        color: 0xd8c5aa,
        roughness: 1
    })
);

carpet.position.set(0, 0.02, 0);
carpet.receiveShadow = true;
scene.add(carpet);



const windowFrameMaterial = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.5
});

const glassMaterial = new THREE.MeshStandardMaterial({
    color: 0xa9d8ed,
    transparent: true,
    opacity: 0.35,
    roughness: 0.2
});


const windowFrame = new THREE.Group();

const glass = new THREE.Mesh(
    new THREE.BoxGeometry(2.6, 1.8, 0.04),
    glassMaterial
);

windowFrame.add(glass);

const verticalFrame = new THREE.Mesh(
    new THREE.BoxGeometry(0.08, 1.9, 0.08),
    windowFrameMaterial
);

windowFrame.add(verticalFrame);

const horizontalFrame = new THREE.Mesh(
    new THREE.BoxGeometry(2.7, 0.08, 0.08),
    windowFrameMaterial
);

horizontalFrame.position.y = 0;
windowFrame.add(horizontalFrame);

const windowTop = new THREE.Mesh(
    new THREE.BoxGeometry(2.7, 0.08, 0.08),
    windowFrameMaterial
);

windowTop.position.y = 0.95;
windowFrame.add(windowTop);

const windowBottom = windowTop.clone();
windowBottom.position.y = -0.95;
windowFrame.add(windowBottom);

windowFrame.position.set(1.8, 2.5, -4.86);
scene.add(windowFrame);


const curtainMaterial = new THREE.MeshStandardMaterial({
    color: 0xc4b29c,
    roughness: 1
});

const curtainGeometry = new THREE.BoxGeometry(0.35, 2.3, 0.15);

const curtain1 = new THREE.Mesh(curtainGeometry, curtainMaterial);
curtain1.position.set(0.25, 2.3, -4.75);
scene.add(curtain1);

const curtain2 = new THREE.Mesh(curtainGeometry, curtainMaterial);
curtain2.position.set(3.35, 2.3, -4.75);
scene.add(curtain2);


const cable = new THREE.Mesh(
    new THREE.CylinderGeometry(0.015, 0.015, 1.2, 16),
    new THREE.MeshStandardMaterial({ color: 0x292929 })
);

cable.position.set(0, 3.4, 0);
scene.add(cable);

const lampShade = new THREE.Mesh(
    new THREE.CylinderGeometry(0.35, 0.55, 0.35, 32, 1, true),
    new THREE.MeshStandardMaterial({
        color: 0x292929,
        side: THREE.DoubleSide
    })
);

lampShade.position.set(0, 2.55, 0);
scene.add(lampShade);

const bulb = new THREE.Mesh(
    new THREE.SphereGeometry(0.12, 24, 24),
    new THREE.MeshStandardMaterial({
        color: 0xffdca0,
        emissive: 0xffb347,
        emissiveIntensity: 2
    })
);

bulb.position.set(0, 2.35, 0);
scene.add(bulb);

const lampLight = new THREE.PointLight(0xffd6a0, 30, 8);
lampLight.position.set(0, 2.3, 0);
scene.add(lampLight);



const loader = new GLTFLoader();

function addShadows(model) {
    model.traverse((object) => {
        if (object.isMesh) {
            object.castShadow = true;
            object.receiveShadow = true;
        }
    });
}

function placeModel(model, x, z) {
    const box = new THREE.Box3().setFromObject(model);
    model.position.y += 0.04 - box.min.y;
    model.position.x = x;
    model.position.z = z;
}



loader.load(
    '/models/dining-table.glb',

    (gltf) => {
        const table = gltf.scene;

        const box = new THREE.Box3().setFromObject(table);
        const size = new THREE.Vector3();
        box.getSize(size);

        table.scale.setScalar(2.8 / size.x);

        placeModel(table, 0, 0);
        addShadows(table);

        scene.add(table);
        console.log('Table loaded');
    },

    undefined,

    (error) => console.error('Table loading error:', error)
);


loader.load(
    '/models/dining-chair.glb',

    (gltf) => {
        const originalChair = gltf.scene;

        const box = new THREE.Box3().setFromObject(originalChair);
        const size = new THREE.Vector3();
        box.getSize(size);

        originalChair.scale.setScalar(1.1 / size.y);

        const chairs = [
            { x: -0.9, z: -1.4, rotation: 0 },
            { x:  0.9, z: -1.4, rotation: 0 },
            { x: -0.9, z:  1.4, rotation: Math.PI },
            { x:  0.9, z:  1.4, rotation: Math.PI }
        ];

        chairs.forEach((data) => {
            const chair = originalChair.clone(true);

            chair.rotation.y = data.rotation;

            placeModel(chair, data.x, data.z);
            addShadows(chair);

            scene.add(chair);
        });

        console.log('Four chairs loaded');
    },

    undefined,

    (error) => console.error('Chair loading error:', error)
);



loader.load(
    '/models/pendant-lamp_d0e4c8.glb',

    (gltf) => {
        const lamp = gltf.scene;

        const box = new THREE.Box3().setFromObject(lamp);
        const size = new THREE.Vector3();
        box.getSize(size);

        lamp.scale.setScalar(0.9 / size.y);
        lamp.position.set(0, 3.8, 0);

        addShadows(lamp);
        scene.add(lamp);
    },

    undefined,

    () => console.log('Optional pendant lamp not found; using built-in lamp.')
);




loader.load(
    '/models/potted-plant_a3d875.glb',

    (gltf) => {
        const originalPlant = gltf.scene;

        const box = new THREE.Box3().setFromObject(originalPlant);
        const size = new THREE.Vector3();
        box.getSize(size);

        originalPlant.scale.setScalar(1.5 / size.y);

        const plantPositions = [
            [-3.8, -3.8],
            [3.8, -3.8],
            [3.8, 3.8]
        ];

        plantPositions.forEach((position) => {
            const plant = originalPlant.clone(true);

            placeModel(plant, position[0], position[1]);
            addShadows(plant);

            scene.add(plant);
        });

        console.log('Plants loaded successfully!');
    },

    undefined,

    (error) => console.error('Plant loading error:', error)
);



function animate() {
    requestAnimationFrame(animate);

    controls.update();
    renderer.render(scene, camera);
}

animate();



window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();

    renderer.setSize(
        window.innerWidth,
        window.innerHeight
    );
});

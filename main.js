import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

let scene, camera, renderer, controls;
let model;
let mouthMorphTargets = [];
let isTalking = false;
let startTime = 0;

const statusEl = document.getElementById('status');
const talkBtn = document.getElementById('talkBtn');

function init() {
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x050505);

    camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.set(0, 1.6, 2);

    renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    document.body.appendChild(renderer.domElement);

    controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.target.set(0, 1.4, 0);

    // Better lighting for Rick
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0x00ff00, 2, 10);
    pointLight.position.set(2, 2, 2);
    scene.add(pointLight);

    const blueLight = new THREE.PointLight(0x0000ff, 2, 10);
    blueLight.position.set(-2, 2, 2);
    scene.add(blueLight);

    // Load model
    const loader = new GLTFLoader();
    const modelPath = 'model/rick.glb'; 

    statusEl.textContent = 'Loading Rick...';

    loader.load(
        modelPath,
        (gltf) => {
            model = gltf.scene;
            
            // Center and scale if needed (Sketchfab models can be huge or tiny)
            const box = new THREE.Box3().setFromObject(model);
            const size = box.getSize(new THREE.Vector3());
            const center = box.getCenter(new THREE.Vector3());
            
            // Adjust position so he stands on the ground
            model.position.y = -box.min.y;
            
            scene.add(model);
            statusEl.textContent = 'Rick Loaded (Simulation Mode)';
            console.log('Model loaded successfully');

            // Find blend shapes
            model.traverse((child) => {
                if (child.isMesh && child.morphTargetDictionary) {
                    const dict = child.morphTargetDictionary;
                    for (const key in dict) {
                        const lowerKey = key.toLowerCase();
                        if (lowerKey.includes('mouth') || lowerKey.includes('viseme') || lowerKey.includes('open')) {
                            mouthMorphTargets.push({
                                mesh: child,
                                index: dict[key],
                                name: key
                            });
                        }
                    }
                }
            });

            if (mouthMorphTargets.length === 0) {
                console.warn('No mouth morph targets found in this model. Using scale-based simulation.');
                statusEl.textContent = 'Rick Loaded (Scale-Sim Mode)';
            }
        },
        undefined,
        (error) => {
            console.error('Error loading model:', error);
            statusEl.textContent = 'Error: Model not found';
        }
    );

    talkBtn.addEventListener('click', () => {
        isTalking = !isTalking;
        talkBtn.textContent = isTalking ? 'Stop Talking' : 'Start Talking';
        talkBtn.style.background = isTalking ? '#f44' : '#0f0';
        if (isTalking) startTime = performance.now();
    });

    window.addEventListener('resize', onWindowResize, false);
    animate();
}

function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}

function animate() {
    requestAnimationFrame(animate);
    controls.update();
    
    if (isTalking) {
        const elapsed = (performance.now() - startTime) / 1000;
        const influence = (Math.sin(elapsed * 15) * 0.5 + 0.5);

        if (mouthMorphTargets.length > 0) {
            // Real Morph Target Lip Sync
            mouthMorphTargets.forEach(target => {
                target.mesh.morphTargetInfluences[target.index] = influence;
            });
        } else if (model) {
            // Fallback: Head/Body Bop Simulation
            // We oscillate the scale slightly to simulate "energy" of talking
            const scaleOsc = 1 + Math.sin(elapsed * 20) * 0.02;
            model.scale.set(1, scaleOsc, 1);
            
            // Also a slight rotation
            model.rotation.y = Math.sin(elapsed * 5) * 0.05;
        }
    } else if (model) {
        // Reset
        model.scale.set(1, 1, 1);
        model.rotation.y = 0;
        mouthMorphTargets.forEach(target => {
            target.mesh.morphTargetInfluences[target.index] = 0;
        });
    }

    renderer.render(scene, camera);
}

init();

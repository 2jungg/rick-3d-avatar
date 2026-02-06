const fs = require('fs');
const path = require('path');
const THREE = require('three');
const { GLTFLoader } = require('three/examples/jsm/loaders/GLTFLoader.js');

// Mocking some browser globals for GLTFLoader
global.self = global;
global.window = global;
global.navigator = { userAgent: 'node' };

const modelPath = path.join(__dirname, 'public/model/rick.glb');
const buffer = fs.readFileSync(modelPath);

// GLTFLoader expects an ArrayBuffer
const arrayBuffer = buffer.buffer.slice(buffer.byteOffset, buffer.byteOffset + buffer.byteLength);

const loader = new GLTFLoader();
loader.parse(arrayBuffer, '', (gltf) => {
    console.log('Model parsed successfully!');
    gltf.scene.traverse((child) => {
        if (child.isMesh && child.morphTargetDictionary) {
            console.log(`\nMesh: ${child.name}`);
            console.log('Morph Targets:', JSON.stringify(child.morphTargetDictionary, null, 2));
        }
    });
}, (error) => {
    console.error('Error parsing GLTF:', error);
});

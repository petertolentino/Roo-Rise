import * as THREE from 'three'

// Initialize variables to see
const scene = new THREE.Scene()
const camera = new THREE.PerspectiveCamera(75, window.innerWidth/window.innerHeight, 0.1, 1000)
const renderer = new THREE.WebGLRenderer()
renderer.setSize( window.innerWidth, window.innerHeight )
document.body.appendChild( renderer.domElement )

// Initialize the plane
const geometry = new THREE.PlaneGeometry( 1, 1, 1 ) // Dimensions (w, h, d)
const material = new THREE.MeshBasicMaterial( { color: 0x00ff00 } ) // 0x00ff00 = Green
const plane = new THREE.Mesh( geometry, material ) // Takes the geometry and applies the material to it
scene.add( plane )

camera.position.z = 5; // move camera geometry and camera don't overlap

// render/animation loop
function animate( time: number ) {
    // rotation
    plane.rotation.x = time / 2000
    plane.rotation.y = time / 1000

    renderer.render( scene, camera)
}
renderer.setAnimationLoop( animate )


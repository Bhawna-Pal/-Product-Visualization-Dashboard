import { useEffect, useRef } from "react";
import * as THREE from "three";

function Product3D() {
  const mountRef = useRef(null);

  useEffect(() => {
    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#f5f5f5");

    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / 400,
      0.1,
      1000
    );
    camera.position.z = 3;

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, 400);

    // ✅ FIX: correct ref usage
    const mountNode = mountRef.current;

    // clear old content (important for React strict mode)
    mountNode.innerHTML = "";
    mountNode.appendChild(renderer.domElement);

    // Cube
    const geometry = new THREE.BoxGeometry();
    const material = new THREE.MeshStandardMaterial({
      color: "blue",
    });

    const cube = new THREE.Mesh(geometry, material);
    scene.add(cube);

    // Light
    const light = new THREE.DirectionalLight(0xffffff, 1);
    light.position.set(2, 2, 2);
    scene.add(light);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    // Animation
    const animate = () => {
      requestAnimationFrame(animate);

      cube.rotation.x += 0.01;
      cube.rotation.y += 0.01;

      renderer.render(scene, camera);
    };

    animate();

    // Cleanup (safe)
    return () => {
      if (mountNode) {
        mountNode.innerHTML = "";
      }
      renderer.dispose();
    };
  }, []);

 return (
  <div
    style={{
      textAlign: "center",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      height: "100vh",
    }}
  >
    <h1>3D Product View</h1>

    <div
      ref={mountRef}
      style={{
        width: "100%",
        display: "flex",
        justifyContent: "center",
      }}
    />
  </div>
);
}

export default Product3D;
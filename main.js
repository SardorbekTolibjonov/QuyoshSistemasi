import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

window.addEventListener("load", () =>{
    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
        60,
        window.innerWidth / window.innerHeight,
        0.1,
        1000
    );

    camera.position.z = 70;
    camera.position.y = 20;

    const renderer = new THREE.WebGLRenderer({ canvas: document.getElementById("canvas"), antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.05);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0xffffff, 800, 300);
    pointLight.position.set(0,0,0);
    scene.add(pointLight);

    const loader = new THREE.TextureLoader();

    const quyoshGeometry = new THREE.SphereGeometry(2,32,32);
    const quyoshMaterial = new THREE.MeshBasicMaterial({map: loader.load("textures/quyosh.jpg")});
    const quyosh = new THREE.Mesh(quyoshGeometry, quyoshMaterial);
    scene.add(quyosh);

    const merkuriyGeometry = new THREE.SphereGeometry(0.7, 32, 32);
    const merkuriyMaterial = new THREE.MeshStandardMaterial({ 
        map: loader.load("textures/merkuriy.jpg"),
        roughness: 1,
        metalness: 0
    });
    const merkuriy = new THREE.Mesh(merkuriyGeometry, merkuriyMaterial);
    merkuriy.position.x = 7; // Quyoshdan 20 birlik uzoqda
    scene.add(merkuriy);

    const vneraGeometry = new THREE.SphereGeometry(1.8, 32, 32);
    const vneraMaterial = new THREE.MeshStandardMaterial({ 
        map: loader.load("textures/vnera.jpg"),
        roughness: 1,
        metalness: 0
    });
    const vnera = new THREE.Mesh(vneraGeometry, vneraMaterial);
    vnera.position.x = 15; // Quyoshdan 20 birlik uzoqda
    scene.add(vnera);

    const yerGeometry = new THREE.SphereGeometry(2, 32, 32);
    const yerMaterial = new THREE.MeshStandardMaterial({ 
        map: loader.load("textures/yer.jpg"),
        roughness: 1,
        metalness: 0
    });
    const yer = new THREE.Mesh(yerGeometry, yerMaterial);
    yer.position.x = 20; // Quyoshdan 20 birlik uzoqda
    scene.add(yer);

    const oyGeometry = new THREE.SphereGeometry(0.3 , 32, 32);
    const oyMaterial = new THREE.MeshStandardMaterial({ 
        map: loader.load("textures/oy.jpg"),
        roughness: 1,
        metalness: 0
    });
    const oy = new THREE.Mesh(oyGeometry, oyMaterial);
    oy.position.x = 23;
    scene.add(oy);


    const marsGeometry = new THREE.SphereGeometry(1, 32, 32);
    const marsMaterial = new THREE.MeshStandardMaterial({ 
        map: loader.load("textures/mars.jpg"),
        roughness: 1,
        metalness: 0 });
    const mars = new THREE.Mesh(marsGeometry, marsMaterial);
    mars.position.x = 20;
    scene.add(mars);

    const yupiterGeometry = new THREE.SphereGeometry(3.5, 32, 32);
    const yupiterMaterial = new THREE.MeshStandardMaterial({ 
        map: loader.load("textures/yupiter.jpg"),
        roughness: 1,
        metalness: 0 });
    const yupiter = new THREE.Mesh(yupiterGeometry, yupiterMaterial);
    yupiter.position.x = 45;
    scene.add(yupiter);


    const saturnGeometry = new THREE.SphereGeometry(3, 32, 32);
    const saturnMaterial = new THREE.MeshStandardMaterial({ 
        map: loader.load("textures/saturn.jpg"),
        roughness: 1,
        metalness: 0 });
    const saturn = new THREE.Mesh(saturnGeometry, saturnMaterial);
    saturn.position.x = 60;
    scene.add(saturn);

    const saturnHalqaGeometry = new THREE.RingGeometry(4, 7,32);
    const saturnHalqaMaterial = new THREE.MeshStandardMaterial({ 
        map: loader.load("textures/saturnHalqasi.png"),
        roughness: 1,
        metalness: 0,
        side: THREE.DoubleSide
    });
    const saturnHalqa = new THREE.Mesh(saturnHalqaGeometry, saturnHalqaMaterial);
    saturnHalqa.position.x = 60;
    saturnHalqa.rotation.x = Math.PI / 2;
    scene.add(saturnHalqa);

    const uranGeometry = new THREE.SphereGeometry(2.5, 32, 32);
    const uranMaterial = new THREE.MeshStandardMaterial({ 
        map: loader.load("textures/uran.jpg"),
        roughness: 1,
        metalness: 0
    });
    const uran = new THREE.Mesh(uranGeometry, uranMaterial);
    uran.position.x = 78;
    scene.add(uran);

    const neptunGeometry = new THREE.SphereGeometry(2.3, 32, 32);
    const neptunMaterial = new THREE.MeshStandardMaterial({ 
        map: loader.load("textures/neptun.jpg"),
        roughness: 1,
        metalness: 0
    });
    const neptun = new THREE.Mesh(neptunGeometry, neptunMaterial);
    neptun.position.x = 95;
    scene.add(neptun);

    const koinotTexture = loader.load("textures/koinot.jpg");
    scene.background = koinotTexture;

    

    let merkuriyBurchak = 0;
    let vneraBurchak = 0;
    let yerBurchak = 0;
    let marsBurchak = 0;
    let yupiterBurchak = 0;
    let saturnBurchak = 0;
    let uranBurchak = 0;
    let neptunBurchak = 0;
    let oyBurchak = 0;

    function animate(){
        requestAnimationFrame(animate);
        // Merkuriy — eng tez
        merkuriyBurchak += 0.004;
        merkuriy.position.x = Math.cos(merkuriyBurchak) * 8;
        merkuriy.position.z = Math.sin(merkuriyBurchak) * 8;
        merkuriy.rotation.y += 0.001;

        // Venera
        vneraBurchak += 0.003;
        vnera.position.x = Math.cos(vneraBurchak) * 13;
        vnera.position.z = Math.sin(vneraBurchak) * 13;
        vnera.rotation.y += 0.0008;

        // Yer
        yerBurchak += 0.001;
        yer.position.x = Math.cos(yerBurchak) * 20;
        yer.position.z = Math.sin(yerBurchak) * 20;
        yer.rotation.y += 0.002;

        oyBurchak += 0.01;
        oy.position.x = yer.position.x + Math.cos(oyBurchak) * 3;
        oy.position.z = yer.position.z + Math.sin(oyBurchak) * 3;

        // Mars
        marsBurchak += 0.0007;
        mars.position.x = Math.cos(marsBurchak) * 28;
        mars.position.z = Math.sin(marsBurchak) * 28;
        mars.rotation.y += 0.0019;

        // Yupiter
        yupiterBurchak += 0.0004;
        yupiter.position.x = Math.cos(yupiterBurchak) * 45;
        yupiter.position.z = Math.sin(yupiterBurchak) * 45;
        yupiter.rotation.y += 0.003;

        // Saturn
        saturnBurchak += 0.0003;
        saturn.position.x = Math.cos(saturnBurchak) * 62;
        saturn.position.z = Math.sin(saturnBurchak) * 62;
        saturn.rotation.y += 0.002;
        saturnHalqa.position.x = saturn.position.x;
        saturnHalqa.position.z = saturn.position.z;

        // Uran
        uranBurchak += 0.0002;
        uran.position.x = Math.cos(uranBurchak) * 78;
        uran.position.z = Math.sin(uranBurchak) * 78;
        uran.rotation.y += 0.0015;

        // Neptun — eng sekin
        neptunBurchak += 0.0001;
        neptun.position.x = Math.cos(neptunBurchak) * 95;
        neptun.position.z = Math.sin(neptunBurchak) * 95;
        neptun.rotation.y += 0.0014;

        quyosh.rotation.y += 0.0004;

        controls.update();
        renderer.render(scene, camera);
    }

    animate();
})
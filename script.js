/* ================= START ================= */

function startProject(){

    document.getElementById("welcomeScreen").style.display="none";

    document.getElementById("mainProject").style.display="flex";

}

/* ================= VARIABLES ================= */

let scene,camera,renderer,propeller;

let currentRPM = 0;

/* ================= PREDICT ================= */

function predict(){

    let speed =
        parseFloat(document.getElementById("speed").value);

    let power =
        parseFloat(document.getElementById("power").value);

    let rpm =
        parseFloat(document.getElementById("rpm").value);

    let diameter =
        parseFloat(document.getElementById("diameter").value);

    let blades =
        parseInt(document.getElementById("blades").value);

    if(
        isNaN(speed) ||
        isNaN(power) ||
        isNaN(rpm) ||
        isNaN(diameter) ||
        isNaN(blades)
    ){

        alert("Enter Valid Values");

        return;
    }

    let efficiency =
        (speed * diameter) / (power / 1000)
        + Math.sin(rpm / 100);

    currentRPM = rpm;

    document.getElementById("result").innerHTML = `

        ⚓ Current Efficiency:
        ${efficiency.toFixed(2)} <br>

        ⚙️ RPM:
        ${rpm} <br>

        🌀 Blades:
        ${blades}

    `;

    setTimeout(()=>{

        document.getElementById("mainProject").style.display="none";

        document.getElementById("page3D").style.display="flex";

        init3D(blades);

    },1500);

}

/* ================= 3D ================= */

function init3D(bladeCount){

    const container =
        document.getElementById("propeller3d");

    scene = new THREE.Scene();

    camera = new THREE.PerspectiveCamera(
        75,
        window.innerWidth / window.innerHeight,
        0.1,
        1000
    );

    renderer = new THREE.WebGLRenderer({
        antialias:true,
        alpha:true
    });

    renderer.setSize(
        window.innerWidth,
        window.innerHeight
    );

    container.innerHTML="";

    container.appendChild(renderer.domElement);

    /* ================= LIGHTS ================= */

    const light1 =
        new THREE.PointLight(0xffffff,3);

    light1.position.set(5,5,5);

    scene.add(light1);

    const light2 =
        new THREE.AmbientLight(0x404040,3);

    scene.add(light2);

    /* ================= ENGINE ================= */

    const engine = new THREE.Mesh(

        new THREE.BoxGeometry(3,3,3),

        new THREE.MeshStandardMaterial({

            color:0x777777,

            metalness:1,

            roughness:0.3

        })

    );

    engine.position.x = 6;

    scene.add(engine);

    /* ================= SHAFT ================= */

    const shaft = new THREE.Mesh(

        new THREE.CylinderGeometry(0.2,0.2,8),

        new THREE.MeshStandardMaterial({

            color:0xc0c0c0,

            metalness:1

        })

    );

    shaft.rotation.z = Math.PI/2;

    shaft.position.x = 2;

    scene.add(shaft);

    /* ================= HUB ================= */

    propeller = new THREE.Group();

    const hub = new THREE.Mesh(

        new THREE.SphereGeometry(0.9,32,32),

        new THREE.MeshStandardMaterial({

            color:0xd4a017,

            metalness:1,

            roughness:0.1

        })

    );

    propeller.add(hub);

    /* ================= REAL PROPELLER ================= */

    for(let i=0;i<bladeCount;i++){

        const blade = new THREE.Mesh(

            new THREE.CylinderGeometry(
                0.1,
                1,
                3,
                20,
                1,
                false,
                0,
                Math.PI
            ),

            new THREE.MeshStandardMaterial({

                color:0xd4a017,

                metalness:1,

                roughness:0.1

            })

        );

        blade.rotation.z =
            (i*Math.PI*2)/bladeCount;

        blade.rotation.y = 1.3;

        blade.position.x = -1;

        propeller.add(blade);

    }

    propeller.position.x = -3;

    scene.add(propeller);

    camera.position.z = 10;

    animate();

}

/* ================= ANIMATION ================= */

function animate(){

    requestAnimationFrame(animate);

    if(propeller){

        propeller.rotation.x += currentRPM/5000;

    }

    renderer.render(scene,camera);

}
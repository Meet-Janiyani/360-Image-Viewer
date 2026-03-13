import { Canvas, useLoader } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";

function Panorama({image}){

    const texture = useLoader(THREE.TextureLoader,image);

    texture.colorSpace = THREE.SRGBColorSpace;
    texture.wrapS = THREE.RepeatWrapping;
    texture.repeat.x = -1;
    texture.anisotropy = 16;

    return(

    <mesh>

        <sphereGeometry args={[500,60,40]} />

        <meshBasicMaterial
        map={texture}
        side={THREE.BackSide}
        />

    </mesh>

    );
}

export default function Viewer({image}){

    return(

    <Canvas
        camera={{position:[0,0,0.1]}}
        gl={{
        toneMapping: THREE.NoToneMapping
        }}
        style={{height:"100vh"}}
    >

        <Panorama image={image}/>

        <OrbitControls
            enableZoom={false}
            enablePan={false}
            rotateSpeed={0.5}
        />

    </Canvas>

    );
}
import { Grid, OrbitControls, Text3D,Html } from "@react-three/drei";
import { Player } from "./Player";
import { RigidBody } from "@react-three/rapier";
import { useRef, useState } from "react";
import { Playground } from "./Playground";

export const Experience = () => {

  const [text_platform,setText_platform] = useState(false);
  console.log(text_platform);
  return (
    <>
      <directionalLight position={[-10, 10, 5]} intensity={0.4} castShadow />
      <directionalLight position={[10, 10, 5]} intensity={0.2} />
      <OrbitControls />
      <ambientLight intensity={1} />
      <Player setText_platform={setText_platform}/>



    {/* 3d Text */}
   <RigidBody position={[-4,1.5,-6.8]}> 
        <Text3D 
            size={ 1.4 }
            height={ 0.4 }
            curveSegments={ 12 }
            bevelEnabled
            bevelThickness={ 0.1 }
            bevelSize={ 0.02 }
            bevelOffset={ 0 }
            bevelSegments={ 5 }
            font="./fonts/helvetiker_regular.typeface.json">

            THE 

           {

            text_platform === true &&  
            
            <Html
            as='div'
            style={{
                transition: 'all 0.5s',
                opacity: text_platform === true ? 1 : 0,
                transform: `scale(${text_platform === true ? 1 : 0.3})`
              }}
            wrapperClass="htmlTEXT"
            >HELLO WORLD</Html>
           }

          <meshNormalMaterial color={'white'} />
        </Text3D>
   </RigidBody>

   <RigidBody position={[-4.5,0,-7]}> 
        <Text3D 
            size={ 1.4 }
            height={ 0.4 }
            curveSegments={ 12 }
            bevelEnabled
            bevelThickness={ 0.1 }
            bevelSize={ 0.03 }
            bevelOffset={ 0 }
            bevelSegments={ 5 }
            font="./fonts/helvetiker_regular.typeface.json">

            MIND 

          <meshNormalMaterial color={'white'} />
        </Text3D>
   </RigidBody>

   <RigidBody position={[0,0,-7]} name="platform"> 
        <Text3D 
            size={ 1.4 }
            height={ 0.4 }
            curveSegments={ 12 }
            bevelEnabled
            bevelThickness={ 0.1 }
            bevelSize={ 0.03 }
            bevelOffset={ 0 }
            bevelSegments={ 5 }
            font="./fonts/helvetiker_regular.typeface.json">

            Platform 

          <meshNormalMaterial color={'white'} />
        </Text3D>
   </RigidBody>


    <Playground />

    {/*Ground  */}
     <RigidBody type="fixed" friction={5} name="ground">
        <mesh position-y={-0.251} receiveShadow>
        <boxGeometry args={[20, 0.5, 20]} />
        <meshStandardMaterial color="mediumpurple" />
        </mesh>
     </RigidBody>


      <Grid
        sectionSize={10}
        sectionColor={"white"}
        sectionThickness={1}
        cellSize={1}
        cellColor={"#ececec"}
        cellThickness={0.6}
        infiniteGrid
        fadeDistance={100}
        fadeStrength={5}
      />

      
    </>
  );
};

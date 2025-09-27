import { PerspectiveCamera, useKeyboardControls } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { RigidBody, vec3 } from "@react-three/rapier";
import { Controls } from "../App";
import { useRef } from "react";
import { Vector3 } from "three";




const MOVEMENT_SPEED = 5;
const JUMP_FORCE = 10;

export const Player = ({setText_platform}) => {


  const [,get] = useKeyboardControls();
  const cub_ref = useRef();
  const inTheAir = useRef(false);
  const impulse = new Vector3(); 
  const camera = useRef();
  const cameraTarget = useRef(new Vector3(0,0,0));

  useFrame(()=>{

    cameraTarget.current.lerp(vec3(cub_ref.current.translation()), 0.5);
    camera.current.lookAt(cameraTarget.current);



    impulse.x = 0;
    impulse.y = 0;
    impulse.z = 0;

    const curVel = cub_ref.current?.linvel();//y > 0 
    

    if (get()[Controls.forward]) {
        impulse.z -=MOVEMENT_SPEED;
    }
    if (get()[Controls.back]) {
      impulse.z +=MOVEMENT_SPEED;
    }
    if (get()[Controls.left]) {
      impulse.x -=MOVEMENT_SPEED

    }
    if (get()[Controls.right]) {
      impulse.x +=MOVEMENT_SPEED
    }
    if ( get()[Controls.jump]  && !inTheAir.current ) {
      impulse.y +=JUMP_FORCE;
      inTheAir.current = true; // ball ? true
    }
    else{
      impulse.y = curVel?.y;
    }

    cub_ref.current?.setLinvel(impulse,true);

  })


  return <RigidBody 
          lockRotations
          colliders="ball"
            gravityScale={2.5}
          ref={cub_ref} 
           onCollisionEnter={
            (ob)=>{
              if(ob.rigidBodyObject.name ==="ground"){
                inTheAir.current = false; // ball ? false
              }
              if(ob.rigidBodyObject.name ==="ourScene"){
                inTheAir.current = false; // ball ? false
              }

              if(ob.rigidBodyObject.name ==="platform"){
                setText_platform(true);
                console.log("HIT THE PLATFORM");
              }
             
            }
           }
           
          >

            <PerspectiveCamera makeDefault position={[0,6,8]} ref={camera} />
                  <mesh position-y={0.5} castShadow>
                    <boxGeometry args={[1, 1, 1]} />
                    <meshStandardMaterial color="greenyellow" />
                  </mesh>
          </RigidBody>
};

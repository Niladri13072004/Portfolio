import React, { useEffect, useRef } from "react";
import { useGLTFWithKTX2 } from "../utils/useGLTFWithKTX2";
import { convertMaterialsToMeshBasicMaterial } from "../utils/convertMaterial";
import { playSound } from "../../utils/audioSystem";

const DOOR_ANIMATION_CONFIG = {
  pivotPointOne: 0.17,
  pivotPointTwo: 0.8,
  openAngle: Math.PI / 2,
  closeAngle: 0,
};

export default function Model({ progress = 0, ...props }) {
  const { nodes, materials } = useGLTFWithKTX2("/models/ExtrasThreeT-v1.glb");
  const doorRef = useRef();
  const doorState = useRef("closed");

  convertMaterialsToMeshBasicMaterial(materials);

  useEffect(() => {
    if (!doorRef.current) return;

    const shouldOpen =
      progress >= DOOR_ANIMATION_CONFIG.pivotPointOne &&
      progress < DOOR_ANIMATION_CONFIG.pivotPointTwo;
    const nextState = shouldOpen ? "open" : "closed";

    if (doorState.current === nextState) return;

    doorRef.current.rotation.z = shouldOpen
      ? DOOR_ANIMATION_CONFIG.openAngle
      : DOOR_ANIMATION_CONFIG.closeAngle;
    doorState.current = nextState;
    playSound(shouldOpen ? "doorOpening" : "doorClosing");
  }, [progress]);

  return (
    <group {...props} dispose={null}>
      <mesh
        geometry={nodes.extras_three_Baked.geometry}
        material={materials["MergedBake_Baked.006"]}
        position={[0.597, 68.353, 2.812]}
        rotation={[Math.PI / 2, 0, 0]}
      />
      <mesh
        ref={doorRef}
        geometry={nodes.door.geometry}
        material={materials["MergedBake_Baked.006"]}
        position={[-2.935, 67.848, 0.906]}
        rotation={[Math.PI / 2, 0, 0]}
      />
    </group>
  );
}

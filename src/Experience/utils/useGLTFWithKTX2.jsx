import { useGLTF } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import { KTX2Loader } from "three-stdlib";
import { assetUrl } from "../../utils/assets";

const ktx2Loader = new KTX2Loader();
ktx2Loader.setTranscoderPath(assetUrl("/basis/"));

export function useGLTFWithKTX2(path) {
  const { gl } = useThree();

  return useGLTF(assetUrl(path), true, true, (loader) => {
    loader.setKTX2Loader(ktx2Loader.detectSupport(gl));
  });
}

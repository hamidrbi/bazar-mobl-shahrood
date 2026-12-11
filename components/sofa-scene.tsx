"use client";
import {useEffect,useMemo} from "react";
import {Canvas} from "@react-three/fiber";
import {OrbitControls,RoundedBox} from "@react-three/drei";
import {DataTexture,RepeatWrapping,RGBAFormat} from "three";
interface SceneProps{color:string;base:string;light:number;fabric:string;model:string;room:string}
function Furniture({color,base,fabric,model}:SceneProps){
  const texture=useMemo(()=>{
    const size=64, data=new Uint8Array(size*size*4);
    for(let i=0;i<size*size;i++){
      const x=i%size,y=Math.floor(i/size);
      const n=fabric==="مخمل"?235+Math.sin(y)*10:fabric==="پارچه بوکله"?210+Math.sin(x*11+y*7)*35:220+(x%2===y%2?25:0);
      data.set([n,n,n,255],i*4);
    }
    const map=new DataTexture(data,size,size,RGBAFormat);
    map.wrapS=map.wrapT=RepeatWrapping;map.repeat.set(7,4);map.needsUpdate=true;
    return map;
  },[fabric]);
  useEffect(()=>()=>texture.dispose(),[texture]);
  const wide=model==="آوند"?3.42:3;
  const cushion=model==="آوند"?3:2;
  const upholstery={color,map:texture,roughness:fabric==="مخمل"?.61:.92};
  return <group position={[0,-.52,0]}>
    <RoundedBox args={[wide,.21,1.12]} radius={.085} smoothness={5} position={[0,.22,0]} castShadow receiveShadow><meshStandardMaterial color={base} roughness={.58}/></RoundedBox>
    {[-1,1].flatMap(x=>[-1,1].map(z=><mesh key={x+":"+z} position={[x*(wide/2-.23),.11,z*.41]} rotation={[z*.08,0,-x*.12]} castShadow><cylinderGeometry args={[.054,.042,.23,18]}/><meshStandardMaterial color={base} roughness={.58}/></mesh>))}
    <RoundedBox args={[wide,.31,1.16]} radius={.14} smoothness={5} position={[0,.43,0]} castShadow receiveShadow><meshStandardMaterial {...upholstery}/></RoundedBox>
    {Array.from({length:cushion},(_,i)=>{
      const section=(wide-.57)/cushion, x=(i-(cushion-1)/2)*section;
      return <group key={i}>
        <RoundedBox args={[section-.022,.20,.85]} radius={.09} smoothness={6} position={[x,.65,.1]} castShadow receiveShadow><meshStandardMaterial {...upholstery}/></RoundedBox>
        <RoundedBox args={[section-.028,.57,.23]} radius={.1} smoothness={6} position={[x,.93,-.33]} rotation={[-.16,0,0]} castShadow receiveShadow><meshStandardMaterial {...upholstery}/></RoundedBox>
      </group>
    })}
    <RoundedBox args={[wide,.65,.22]} radius={.09} smoothness={5} position={[0,.78,-.47]} rotation={[-.13,0,0]} castShadow receiveShadow><meshStandardMaterial {...upholstery}/></RoundedBox>
    {[-1,1].map(x=><group key={x}><RoundedBox args={[.29,.49,1.06]} radius={.134} smoothness={6} position={[x*(wide/2-.15),.68,.04]} castShadow receiveShadow><meshStandardMaterial {...upholstery}/></RoundedBox><RoundedBox args={[.39,.38,.16]} radius={.075} smoothness={5} position={[x*(wide/2-.46),.84,-.23]} rotation={[-.23,0,x*.20]} castShadow receiveShadow><meshStandardMaterial color={x<0?"#9c8b73":"#695e47"} map={texture} roughness={.87}/></RoundedBox></group>)}
  </group>
}
export default function Scene(props:SceneProps){
  return <Canvas aria-label="مدل سه‌بعدی مبل نمونه" shadows frameloop="demand" dpr={[1,1.6]} camera={{position:[3.8,2,4.2],fov:40}} gl={{antialias:true}} fallback={<p>نمای سه‌بعدی در این مرورگر در دسترس نیست.</p>}>
    <color attach="background" args={[props.room]}/><ambientLight intensity={props.light*.6}/><directionalLight castShadow position={[3,5,4]} intensity={props.light*2.15} shadow-mapSize={[1024,1024]} shadow-normalBias={.02}/><directionalLight intensity={.6} position={[-3,1,-1]}/>
    <mesh rotation={[-Math.PI/2,0,0]} position={[0,-.524,0]} receiveShadow><planeGeometry args={[50,50]}/><meshStandardMaterial color={props.room} roughness={1}/></mesh>
    <Furniture {...props}/><OrbitControls target={[0,.06,0]} minDistance={2.25} maxDistance={8} maxPolarAngle={Math.PI/2.05} enablePan={false} enableDamping={false}/>
  </Canvas>;
}

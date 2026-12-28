import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type HTMLMotionProps,
  type Transition,
  type Variants,
} from 'framer-motion';
import type {ReactNode} from 'react';

export const spring = {type:'spring',stiffness:280,damping:28,mass:.75} satisfies Transition;
export const softSpring = {type:'spring',stiffness:190,damping:24,mass:.9} satisfies Transition;

export const staggerParent:Variants = {
  hidden:{},
  visible:{transition:{staggerChildren:.065,delayChildren:.04}},
};
export const staggerItem:Variants = {
  hidden:{opacity:0,y:20,scale:.985},
  visible:{opacity:1,y:0,scale:1,transition:spring},
};

export function RevealSection({children,delay=0,...props}:HTMLMotionProps<'section'>&{delay?:number}){
  const reduce=useReducedMotion()??false;
  return <motion.section {...props} initial={reduce?false:{opacity:0,y:26}} whileInView={reduce?undefined:{opacity:1,y:0}} viewport={{once:true,amount:.12}} transition={{...softSpring,delay}}>{children}</motion.section>;
}

export function Reveal({children,delay=0,...props}:HTMLMotionProps<'div'>&{delay?:number}){
  const reduce=useReducedMotion()??false;
  return <motion.div {...props} initial={reduce?false:{opacity:0,y:20}} whileInView={reduce?undefined:{opacity:1,y:0}} viewport={{once:true,amount:.12}} transition={{...softSpring,delay}}>{children}</motion.div>;
}

export function Stagger({children,...props}:HTMLMotionProps<'div'>){
  const reduce=useReducedMotion()??false;
  return <motion.div {...props} variants={staggerParent} initial={reduce?false:'hidden'} whileInView={reduce?undefined:'visible'} viewport={{once:true,amount:.08}}>{children}</motion.div>;
}

export function StaggerItem({children,...props}:HTMLMotionProps<'div'>){
  return <motion.div {...props} variants={staggerItem}>{children}</motion.div>;
}

type TiltCardProps=HTMLMotionProps<'article'>&{intensity?:number};
export function TiltCard({children,className,intensity=4,variants,style,...props}:TiltCardProps){
  const reduce=useReducedMotion()??false;
  const x=useMotionValue(0);const y=useMotionValue(0);
  const rotateX=useSpring(useTransform(y,[-.5,.5],[intensity,-intensity]),{stiffness:260,damping:24});
  const rotateY=useSpring(useTransform(x,[-.5,.5],[-intensity,intensity]),{stiffness:260,damping:24});
  function move(event:React.PointerEvent<HTMLElement>){
    if(reduce||event.pointerType!=='mouse')return;
    const rect=event.currentTarget.getBoundingClientRect();
    x.set((event.clientX-rect.left)/rect.width-.5);
    y.set((event.clientY-rect.top)/rect.height-.5);
  }
  function reset(){x.set(0);y.set(0)}
  return <motion.article {...props} className={className} variants={variants??staggerItem} onPointerMove={move} onPointerLeave={reset} onPointerCancel={reset} whileHover={reduce?undefined:{y:-5}} whileTap={reduce?undefined:{scale:.985}} transition={spring} style={{...style,...(reduce?{}:{rotateX,rotateY,transformPerspective:1100})}}>{children}</motion.article>;
}

export function PageTransition({routeKey,children}:{routeKey:string;children:ReactNode}){
  const reduce=useReducedMotion()??false;
  return <AnimatePresence mode="wait" initial={false}><motion.div key={routeKey} className="route-frame" initial={reduce?false:{opacity:0,y:12}} animate={{opacity:1,y:0}} exit={reduce?undefined:{opacity:0,y:-8}} transition={softSpring}>{children}</motion.div></AnimatePresence>;
}

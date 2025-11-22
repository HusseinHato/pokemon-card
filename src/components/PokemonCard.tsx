import React, { useRef, useCallback } from "react";
import { useSpring, animated, to as interpolate } from "@react-spring/web";
import { clamp } from "../utils/Math";

interface PokemonCardProps {
    foil: string;
    mask: string;
    dataRarity: string;
    image: string;
    foilBrightness: number;
    name: string;
    dataSupertype: string;
}

/* ---SOLIDITY---
foil: `url(./foil/Solidity-Foil.png)`
mask: `url(./holo/Solidity-Holo.png)`
dataRarity: "reverse holo"
image: "./cards/Solidity.png"
foilBrightness: 0.8
name: Solidity
*/ 

export default function PokemonCard({foil, mask, dataRarity, image, foilBrightness, name, dataSupertype}:PokemonCardProps) {

    const cardRef = useRef<HTMLDivElement | null>(null);
    
      function fx(x: number): number {
        return 15 - 30 * x;
      }
    
      function fy(y: number): number {
        return -25 + 50 * y;
      }
    
      const [springProps, api] = useSpring(() => ({
        rotX: 0,
        rotY: 0,
        glareX: 0,
        glareY: 0,
        glareOpacity: 0,
        config: { mass: 5, tension: 200, friction: 35 },
      }));
    
      const handlePointerMove = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
        const card = cardRef.current;
        if (!card) return;
    
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
    
        const normalizedX = x / rect.width;
        const normalizedY = y / rect.height;
    
        const rotX = fx(normalizedX); // Tilt around X
        const rotY = fy(normalizedY);  // Tilt around Y
    
        api.start({ rotX, rotY, glareX: normalizedX, glareY: normalizedY, glareOpacity: 1 });
      }, [api]);
    
      const handlePointerLeave = useCallback(() => {
        api.start({ rotX: 0, rotY: 0, glareX: 0.5, glareY: 0.5, glareOpacity: 0 });
      }, [api]);

    return (
        <animated.div
            data-supertype={dataSupertype}
            data-rarity={dataRarity}
            ref={cardRef}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            className='card masked'
            style={{
                '--rotate-x': springProps.rotX.to((x) => `${x}deg`),
                '--rotate-y': springProps.rotY.to((y) => `${y}deg`),
                '--pointer-x': springProps.glareX.to((x) => `${x * 100}%`),
                '--pointer-y': springProps.glareY.to((y) => `${y * 100}%`),
                '--pointer-from-left': springProps.glareX.to((x) => (x)),
                '--pointer-from-top': springProps.glareY.to((y) => (y)),
                '--pointer-from-center': interpolate([springProps.glareX, springProps.glareY], (x, y) =>
                    clamp(Math.sqrt(((y - 0.5) ** 2 + (x - 0.5) ** 2)) / 0.8, 0, 1)
                ),
                '--card-opacity': springProps.glareOpacity,
                '--foil': foil,
                '--mask': mask,
                '--foil-brightness': foilBrightness,
                '--card-aspect': 0.718,
                '--card-radius': `4.55% / 3.5%`,
                '--seedx': Math.random(),
                '--seedy': Math.random(),
                '--cosmobg': `${Math.floor( Math.random() * 734 )}px ${Math.floor( Math.random() * 1280 )}px`,
                '--background-x': springProps.glareX.to((x) => `${50 + ((26 * x) - 13)}%`),
                '--background-y': springProps.glareY.to((y) => `${50 + ((30 * y) - 15)}%`),
            } as any}
        >
            <div className='card__translater'>
                <div className='card__rotator' tabIndex={0}>
                    <div className='card__front'>
                        <img src={image} alt={name} width={660} height={921} loading="lazy"/>
                        <div className={'card__shine'}
                        >
                        </div>
                        <div className={'card__glare'}
                        >

                        </div>
                    </div>
                </div>
            </div>
        </animated.div>
    );
}
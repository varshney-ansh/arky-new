"use client";
import { useDraggable } from "@neodrag/react";
import Image from "next/image";
import { useRef, useState } from "react";

export default function SideIcon({ iconPath, name, onHover, onLeave, onDrop }) {
    const draggableRef = useRef(null)
    const [position, setPosition] = useState({ x: 0, y: 0 });
    let node = {
        id: null,
        type: 'serviceNode',
        data: { label: name, image: iconPath },
        position: position,
        parentNode: null,
        extent: undefined,
    };
console.log("Node:", node);
    useDraggable(draggableRef, {
        position: position,
        onDrag: ({ offsetX, offsetY }) => {
            // Calculate position relative to the viewport
            setPosition({
                x: offsetX,
                y: offsetY,
            });
        },
        onDragEnd: ({ event }) => {
            setPosition({ x: 0, y: 0 });
            onDrop(node, {
                x: event.clientX,
                y: event.clientY,
            });
        },
    });
    
    return (
        <div ref={draggableRef} className="h-10 w-10 flex items-center justify-center border hover:ring-2 hover:ring-blue-400 cursor-grab"
            onMouseEnter={(e) =>
                onHover({ iconPath, name, x: e.clientX, y: e.clientY })
            }
            onMouseLeave={onLeave}
            draggable
            onDragStart={(e) => e.preventDefault()}
        >
            <Image alt={name} src={iconPath} height={40} width={40} />
        </div>
    );
}


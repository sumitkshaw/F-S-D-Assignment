'use client';

import { motion, HTMLMotionProps } from 'framer-motion';
import { ReactNode, useState, useRef } from 'react';

interface CardProps extends Omit<HTMLMotionProps<'div'>, 'children'> {
    children: ReactNode;
    tilt?: boolean;
    glow?: boolean;
    gradient?: boolean;
    className?: string;
}

export default function Card({
    children,
    tilt = false,
    glow = false,
    gradient = false,
    className = '',
    ...props
}: CardProps) {
    const [rotateX, setRotateX] = useState(0);
    const [rotateY, setRotateY] = useState(0);
    const [isHovered, setIsHovered] = useState(false);
    const cardRef = useRef<HTMLDivElement>(null);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!tilt || !cardRef.current) return;

        const rect = cardRef.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const mouseX = e.clientX - centerX;
        const mouseY = e.clientY - centerY;

        const rotateXValue = (mouseY / (rect.height / 2)) * -8;
        const rotateYValue = (mouseX / (rect.width / 2)) * 8;

        setRotateX(rotateXValue);
        setRotateY(rotateYValue);
    };

    const handleMouseLeave = () => {
        setRotateX(0);
        setRotateY(0);
        setIsHovered(false);
    };

    const handleMouseEnter = () => {
        setIsHovered(true);
    };

    return (
        <motion.div
            ref={cardRef}
            className={`
        relative bg-card rounded-2xl overflow-hidden
        border border-border/50
        transition-colors duration-300
        ${glow ? 'hover:border-primary/50' : ''}
        ${gradient ? 'gradient-border' : ''}
        ${className}
      `}
            style={{
                perspective: 1000,
                transformStyle: 'preserve-3d',
            }}
            animate={{
                rotateX: tilt ? rotateX : 0,
                rotateY: tilt ? rotateY : 0,
                scale: isHovered ? 1.02 : 1,
            }}
            transition={{
                type: 'spring',
                stiffness: 300,
                damping: 20,
            }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            onMouseEnter={handleMouseEnter}
            {...props}
        >
            {/* Glow effect */}
            {glow && isHovered && (
                <motion.div
                    className="absolute inset-0 pointer-events-none"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    style={{
                        background: `radial-gradient(600px circle at ${rotateY * 10 + 50}% ${rotateX * -10 + 50}%, rgba(99, 102, 241, 0.15), transparent 40%)`,
                    }}
                />
            )}

            {/* Inner glow on edges */}
            {glow && isHovered && (
                <motion.div
                    className="absolute inset-0 pointer-events-none rounded-2xl"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    style={{
                        boxShadow: `
              inset 0 0 30px rgba(99, 102, 241, 0.1),
              0 0 40px rgba(99, 102, 241, 0.2)
            `,
                    }}
                />
            )}

            {children}
        </motion.div>
    );
}

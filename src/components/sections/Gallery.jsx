import React from 'react';
import { motion } from 'framer-motion';
import SectionWrapper from '../layout/SectionWrapper';

const Gallery = () => {
    const images = [
        "/IMG_8527.jpg",
        "/IMG_9893.jpg",
        "/gallery1.jpg",
        "/gallery2.jpg",
        "/gallery3.jpg",
        "/gallery4.jpg",
        "/gallery5.jpeg",
        "/gallery6.jpeg",
        "/gallery7.jpeg",
        "/gallery8.jpeg",
        "/gallery9.jpeg",
        "/gallery10.jpeg",
        "/gallery11.jpeg",
        "/gallery12.jpeg",

    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.15 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, scale: 0.8 },
        visible: {
            opacity: 1,
            scale: 1,
            transition: { duration: 0.5 }
        }
    };

    return (
        <SectionWrapper id="gallery" className="bg-dark-lighter">
            <div className="mb-12 flex justify-between items-end">
                <div>
                    <span className="text-primary font-bold tracking-widest uppercase mb-2 block">Gallery</span>
                    <h2 className="text-4xl md:text-5xl font-poppins font-bold text-white uppercase">
                        Inside The <span className="text-primary">Arena</span>
                    </h2>
                </div>
                <div className="hidden md:block w-32 h-1 bg-primary mb-4" />
            </div>

            <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
            >
                {images.map((img, index) => (
                    <motion.div key={index} variants={itemVariants} className="relative overflow-hidden group h-64 border border-white/5">
                        <img
                            src={img}
                            alt={`Gallery ${index}`}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                    </motion.div>
                ))}
            </motion.div>
        </SectionWrapper>
    );
};

export default Gallery;

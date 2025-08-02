import './features.css';
import React from 'react';
import { motion } from 'framer-motion'; 
// import getImageUrl from './utils.js';

export function Features({heading, desc, imgsrc, isrev}) {
    if (isrev) {
        return(
            <>
            <motion.div className='features'>
            <motion.div className='feature-grid'
                initial = {{opacity : 0}}
                whileInView={{opacity: 1}}
            >
                <motion.div className='photo'
                    initial= {{ opacity: 0, scale: 0 }}
                    whileInView = {{ opacity: 1, scale: 1 }}
                    viewport={{amount: 'all', once: true}}
                    transition={{duration: 2, type: 'spring'}}
                >
                    <img src={imgsrc} alt='img' className='image'></img>
                </motion.div>
                <motion.div className='text'
                    initial= {{ opacity: 0, scale: 0}}
                    whileInView = {{ opacity: 1, scale: 1 }}
                    viewport={{amount: 'all', once: true}}
                    transition={{duration: 2, type: 'spring'}}>
                    <h1 className='heading'> {heading} </h1>
                    <p className='desc'> {desc} </p>
                </motion.div>
            </motion.div>
            </motion.div>
        </>
        );
    }
    else {
        return(
            <>
                <div className='features'>
                <div className='feature-grid'>
                    <motion.div className='text'
                        initial= {{ opacity: 0, scale: 0 }}
                        whileInView = {{ opacity: 1, scale: 1 }}
                        transition={{duration: 2, type: 'spring'}}
                        viewport={{amount: 'all', once: true}}
                    >
                        <h1 className='heading'> {heading} </h1>
                        <p className='desc'> {desc} </p>
                    </motion.div>
                    <motion.div className='photo' 
                    initial= {{ opacity: 0, scale: 0}}
                    whileInView = {{ opacity: 1, scale: 1 }}
                    viewport={{amount: 'all', once: true}}
                    transition={{duration: 2, type: 'spring'}}
                    >
                        <img src={imgsrc} alt='img' className='image'></img>
                    </motion.div >
                </div>
                </div>
            </>
        );
    }
}

export default Features;
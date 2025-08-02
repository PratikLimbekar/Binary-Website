import './card.css';
import { motion } from 'framer-motion';

export function Card({title, desc, imgsrc}) {
    return(
        <>
            <motion.div className='card'>
                <motion.div className='img'
                    initial = {{y:-100, opacity: 0}}
                    whileInView={{opacity: 1, y: 0}}
                    transition={{duration: 0.75}}
                    viewport={{amount: 0.6, once: true
                     }}

                >
                    <img src={imgsrc} alt='img' className='image'>
                    </img>
                </motion.div>
                <motion.div className='heading' 
                    initial = {{x: 100, opacity: 0}}
                    whileInView={{opacity: 1, x: 0}}
                    transition={{duration: 0.75}}>
                    <h1> {title} </h1>
                </motion.div>
                <motion.div className='desc' 
                    initial = {{x: -100, opacity: 0}}
                    whileInView={{opacity: 1, x: 0}}
                    transition={{duration: 0.75}}>
                    <p> {desc} </p>
                </motion.div>
            </motion.div>
        </>
    )
}
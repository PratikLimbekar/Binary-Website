import './signup.css';
import { AnimatePresence, motion } from 'framer-motion';

export function Signup() {
    return(
        <>
        <motion.div className='signup'
        initial = {{scale: 0.8}}
        transition={{ type: "spring" }} animate={{ scale: 1 }}
        >
            <AnimatePresence>
            <motion.h1 className='main'
                initial = {{opacity: 0}}
                transition={{ type: "spring", duration: 2}} whileInView={{ opacity: 1 }}
                viewport={{amount: 'all'}}

            >Want to stay updated with Binary?</motion.h1>
            </AnimatePresence>
            <motion.p className='subtext'
                initial = {{x: -100}}
                whileInView={{x: 0}}
                viewport={{amount: 'some'}}
                transition={{duration: 1}}
            > Sign Up </motion.p>
            <motion.input className='textfield' type='email' name='email' placeholder='Enter your email'
                whileFocus={{outline: 'white', scale: 1.1}}
            ></motion.input>
            <motion.div className='submit-button'
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9}}
            >
                Submit
            </motion.div>
        </motion.div>
        </>
    );
}

export default Signup;
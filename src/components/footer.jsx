import './footer.css';
import { motion, scale } from 'framer-motion';

export function Footer() {
    return(
        <div className='footer'>
            <div className='footer-flex'>
                <div className='col1'>
                    <motion.h1 className='head'
                    
                    >Binary and Binary Notes</motion.h1>
                </div>
                <div className='col2'>
                    <motion.h1 className='head'>Test Binary yourself</motion.h1>
                    <ul>
                        <li> Chat </li>
                        <li> Notes </li>
                    </ul>
                </div>
                <div className='col3'>
                    <motion.h1 className='head'> Contact </motion.h1>
                    <ul>
                        <li> LinkedIn </li>
                        <li> Github </li>
                    </ul>
                </div>
            </div>
        </div>
    );
}

export default Footer;
import Navbar from '../components/navbar';
import './chat.css';

export function Chat() {
    return(
        <>
        <Navbar></Navbar>
        <div className='chat'>
            <div className='question'>
                Hello, Binary here!
                <div className='query-div'>
                <input type='text-box' id='query'>
                </input>
                <button id='send-query'>Submit</button>
                </div>
            </div>
        </div>
        </>
    );
}

export default Chat;
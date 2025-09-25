import './style/global.css';
import './style/theme.css';

import { Container } from './components/Container/';
import { Logo } from './components/Logo';
import { Menu } from './components/Menu';
import { CountDown } from './components/CountDown';
import { Input } from './components/Input';
import { Cycle } from './components/Cycle';
import { DefaultButton } from './components/DefaultButton';
import { PlayCircleIcon } from 'lucide-react';
import { Footer } from './components/Footer';

function App() {

    return (
        <>

            <Container>
                <Logo />
            </Container>

            <Container>
                <Menu />
            </Container>

            <Container>
                <CountDown />
            </Container>

            <Container>
                <form className='form' action="">

                    <div className="formrow">
                        <Input id='meuInput' labelText='task' type='text' placeholder='Digite sua tarefa aqui...' />
                    </div>

                    <div className="formrow">
                        <p>Lorem ipsum dolor sit amet.</p>
                    </div>

                    <div className="formrow">
                        <Cycle />
                    </div>

                    <div className="formrow">
                        <DefaultButton icon={<PlayCircleIcon />} color='green' />
                    </div>

                </form>
            </Container>

            <Container>
                <Footer />
            </Container>
        </>
    )
}

export default App
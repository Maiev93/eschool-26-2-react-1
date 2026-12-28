import { Header } from './components/Header/Header';
import { Container } from './components/Container/Container';
import { BookOrder } from './components/BookOrder/BookOrder';
import { CardsControlled } from './components/CardsControlled/CardsControlled';
import { CardsUncontrolled } from './components/CardsUncontrolled/CardsUncontrolled';

export function App() {
  return (
    <>
      <Header />
      <main>
        <Container />
        <CardsControlled />
        <CardsUncontrolled />
        <BookOrder />
      </main>
    </>
  );
}

export default App;

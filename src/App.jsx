import './App.css';
import {Welcom} from "./Welcom";
import { Button } from './Button';
import { CandidateProfile } from './CandidateProfile';
import { Product } from './Product';
import { UserDetails } from './UserDetails';
import { ProductList } from './ProductList';
import { Alert } from './Alert';
import { CustumButtom } from './CustumButtom';
import { Contact } from './Contact';
import { Newsletter } from './Newsletter';
import { Menu } from './Menu';
import { Counter } from './Counter';
import { LoginCard } from './LoginCard';
import { UserProfile } from './UserProfile';
import { TodoList } from './TodoList';
import { ShoppingCart } from './ShoppingCart';
import { CounterWithReducer } from './CounterWithReducer';
import { ShopppingCartWithReducer } from './ShoppingCartWithReducer';
  
function App() {

  

  return (
    <>
     <div>

      <ShopppingCartWithReducer />
      <CounterWithReducer />
      <ShoppingCart />
      <TodoList />
      <UserProfile />
      <LoginCard />
      <Counter />
      <Menu />
      <Contact />
      <Newsletter/>
      <CustumButtom text="Like"/>
      <CustumButtom text="Bookmark"/>
      <Alert>Your changes have been saved</Alert>
      <Alert type="error">Something went wrong</Alert>
      <ProductList />
      <UserDetails name="Bruce Wayne" isOnline={true} isNewUser={true} isPremium={true} hideOffline={false} role="admin"/>
      <UserDetails name="Thomas Clark" isOnline={false} isNewUser={false} isPremium={true} hideOffline={false}role="moderator"/>
      <UserDetails name="Clara Johnson" isOnline={true} isNewUser={true} isPremium={false} hideOffline={false} role="VIP"/>
      <UserDetails name="Ishay James" isOnline={false} isNewUser={false} isPremium={false} role="VIP"/>
      <Product title="Gaming laptop" price={1299.99} inStock={true} categories={['Electronics','Computers','Gaming']} />
      <Welcom name="Peter" alias="Batman"/>
      <Welcom name="Diana" alias="Superman"/>
      <CandidateProfile/>
      <h1>Code Evolution react course</h1>

      <Welcom name="Peter"/>
      <Welcom name="Diana"/>
      <Button/>
     </div>
    </>
  )
}

export default App

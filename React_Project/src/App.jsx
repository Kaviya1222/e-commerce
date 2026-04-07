import Hello, { SubComponent } from "./01 HelloWorld/Sampleprogram";
import ClassComponent, { Demo, SubClass } from "./02-Component/ClassComponent";
import FunctionalComponent from "./02-Component/functionalComponent";
import JSXExample, { Jsx } from "./Core_Concepts/props/03-jsx/JSX_EXAMPLE";
import PropsExample, { Welcome } from "./Core_Concepts/props/properties";
import "../src/App.css"
import StateExample from "./Core_Concepts/05_State/StateExample";
import EventHandling from "./Core_Concepts/06_EventHandling/EventHandling";
import SimpleForm from "./Core_Concepts/06_EventHandling/SimpleForm";
import StateLimit from "./Core_Concepts/05_State/Limit";
import PropsLimit from "./Core_Concepts/props/props";
import ListKeys from "./Core_Concepts/07 ListKeys/ListKeys";
import UseStateExample from "./HOOKS/01-Use_State";
import UseReducer from "./HOOKS/02_use_Reducer";
import UseEffect from "./HOOKS/03_Use_Effect";
import UserContextExample from "./HOOKS/04_Use_Context";
import UseRefExample from "./HOOKS/05_UseRef";
import UseMemoExample from "./HOOKS/06_UseMemo";


export default function App(){
  return(

    <>            
    <h1>Return is used to extract html tags</h1>
    <Hello />
    <SubComponent />
    <FunctionalComponent />
    <ClassComponent />
    <SubClass />
    <Demo />
    <PropsExample title="Information technology" technology = "frontend"/>
    <JSXExample />
    <StateExample />
    <EventHandling />
    <SimpleForm />
    <Welcome name="Kaviya" />
    <Jsx />
    <StateLimit />
    <PropsLimit limit="5" minlimit="6" />
    <ListKeys />
    <UseStateExample />
    <UseReducer />
    <UseEffect />
    <UserContextExample />
    <UseRefExample />
    <UseMemoExample />
  </>
  );

}
















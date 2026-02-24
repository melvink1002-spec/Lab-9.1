import "./App.css";
import { AlertBox } from "./components/AlertBox/AlertBox";
import { UserProfileCard } from "./components/UserProfileCard/UserProfileCard";

const user = {
    id: "1",
    name: "John Doe",
    email: "john.doe@example.com",
    role: "Software Engineer",
    avatarUrl: "https://example.com/avatar.jpg",
  };

function App() {
  return (
    <div>
      <UserProfileCard user={user} showEmail={true} showRole={true} onEdit={(str) => alert(str)}>

      </UserProfileCard>
      <AlertBox type={'success'} message="Success">
        <p>Hello World</p>
      </AlertBox>
    </div>
  )
}

export default App;

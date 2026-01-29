import { Route, Routes } from "react-router";
import "./App.css";
import About from "./compontes/About/About";
import Countact from "./compontes/Contact/Countact";
import Hearder from "./compontes/Header/Hearder";
import Home from "./compontes/Home/Home";
import Users from "./compontes/Users/Users";
function App() {
	return (
		<>
			<div>
				<Routes>
					<Route path="/" element={<Home />}>
						<Route path="/hearder" element={<Hearder />} />
						<Route path="/about" element={<About />} />
						<Route path="/countact" element={<Countact />} />
						<Route path="/users" element={<Users />} />
					</Route>
				</Routes>
				;
			</div>
		</>
	);
}

export default App;

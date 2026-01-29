import { Outlet } from "react-router";
import Footer from "../Footer/Footer";
import Hearder from "../Header/Hearder";

const Home = () => {
	return (
		<div>
			<Hearder />
			<Outlet />
			<Footer></Footer>
		</div>
	);
};

export default Home;

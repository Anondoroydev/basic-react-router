import { Link } from "react-router";
import "./Headar.css";
const Hearder = () => {
	return (
		<div>
			<div>
				<span>My Wabsite</span>
				<nav>
					<Link to={"/"}>Home</Link>
					<Link to={"about"}>About</Link>
					<Link to={"/countact"}>Home</Link>
					<Link to={"/users"}>Users</Link>
					<Link to={"/about"}>About</Link>
				</nav>
			</div>
		</div>
	);
};

export default Hearder;

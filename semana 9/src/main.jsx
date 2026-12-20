import { start, showStartupError } from "./bootstrap.jsx";
start().catch(showStartupError);

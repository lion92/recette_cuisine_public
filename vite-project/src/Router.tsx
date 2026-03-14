import { BrowserRouter, Routes, Route } from "react-router-dom"
import Home from "../src/component/Home.tsx"
import {JSX} from "react";

const Router = (): JSX.Element => {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />
            </Routes>
        </BrowserRouter>
    )
}

export default Router
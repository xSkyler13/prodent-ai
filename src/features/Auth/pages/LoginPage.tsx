import React from "react";
import LoginPageView from "./LoginPageView";
import { useLoginForm } from "../hooks/useLoginForm";
import './LoginPage.css';

const LoginPage: React.FC = () => {
    const form = useLoginForm();
    return <LoginPageView {...form} />;
};

export default LoginPage;

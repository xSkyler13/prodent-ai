import React, { useState } from 'react';

type Props = {
	email: string;
	password: string;
	emailError: string;
	passwordError: string;
	globalError: string;
	loading: boolean;
	success: boolean;
	showPassword: boolean;
	setEmail: (v: string) => void;
	setPassword: (v: string) => void;
	setShowPassword: React.Dispatch<React.SetStateAction<boolean>>;
	handleSubmit: (e?: React.FormEvent) => void;
};

const LoginPageView: React.FC<Props> = ({
	email,
	password,
	emailError,
	passwordError,
	globalError,
	loading,
	success,
	showPassword,
	setEmail,
	setPassword,
	setShowPassword,
	handleSubmit,
}) => {
	const onEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value);
	const onPasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => setPassword(e.target.value);
	const onTogglePassword = () => setShowPassword((prev) => !prev);
	const [localErrors, setLocalErrors] = useState({ email: false, password: false });
	const [fadingErrors, setFadingErrors] = useState({ email: false, password: false });

	const handleLocalSubmit = (e?: React.FormEvent) => {
		if (e && 'preventDefault' in e) e.preventDefault();

		const emptyEmail = !email.trim();
		const emptyPassword = !password.trim();
		if (!emptyEmail && !emptyPassword) {
			handleSubmit(e);
			return;
		}

		setLocalErrors({ email: emptyEmail, password: emptyPassword });
		const VISIBLE_MS = 2200;
		const FADE_MS = 500;

		setTimeout(() => {
			setFadingErrors({ email: emptyEmail, password: emptyPassword });
			setTimeout(() => {
				setLocalErrors({ email: false, password: false });
				setFadingErrors({ email: false, password: false });
			}, FADE_MS);
		}, VISIBLE_MS);
	};

	return (
		<div className='login'>
			<div
				className='login__card'
				style={{ opacity: 1, transition: '0.3s', transform: 'translateY(0px)' }}
			>
				<div className='login__header'>
					<h2 className='login__title'>Prodent</h2>
					<p className='login__subtitle'>Ingrese sus credenciales para acceder a su cuenta</p>
				</div>
				<form className='login__form' onSubmit={handleLocalSubmit} noValidate>
					<div className='login__form-group'>
						<div
							className={`login__input-wrapper ${email ? 'has-value' : ''} ${localErrors.email ? 'invalid' : ''}`}
						>
							<label htmlFor='email' className='login__label'>
								Correo electrónico
							</label>
							<input type='email' id='email' value={email} onChange={onEmailChange} aria-invalid={!!emailError || localErrors.email} aria-describedby='emailError'/>
						</div>
						<span
							className={`login__error-message ${emailError || localErrors.email ? 'show' : ''} ${fadingErrors.email ? 'fade-out' : ''}`} id='emailError' aria-live='polite'> {emailError || (localErrors.email ? 'El correo es requerido.' : '')}
						</span>
					</div>

					<div className='login__form-group'>
						<div className={`login__input-wrapper ${password ? 'has-value' : ''} ${localErrors.password ? 'invalid' : ''}`}>
							<label htmlFor='password' className='login__label'>
								Contraseña
							</label>
							<input
								type={showPassword ? 'text' : 'password'}
								id='password'
								className='login__input'
								value={password}
								onChange={onPasswordChange}
								aria-invalid={!!passwordError || localErrors.password}
								aria-describedby='passwordError'
							/>
							<button
								type='button'
								className='login__password-toggle'
								id='passwordToggle'
								aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
								aria-pressed={showPassword}
								onClick={onTogglePassword}
							>
								<span className={`login__eye-icon ${showPassword ? 'show-password' : ''}`}></span>
							</button>
						</div>
						<span
							className={`login__error-message ${passwordError || localErrors.password ? 'show' : ''} ${fadingErrors.password ? 'fade-out' : ''
								}`}
							id='passwordError'
							aria-live='polite'
						>
							{passwordError || (localErrors.password ? 'La contraseña es requerida.' : '')}
						</span>
					</div>

					{globalError && (
						<p className='login__error' role='alert'>
							{globalError}
						</p>
					)}
					<div className='login__form-options'>
						<label className='login__remember-wrapper'>
							<input type='checkbox' id='remember' name='remember' />
							<span className='login__checkbox-label'>
								<span className='login__checkmark'></span>
								Recuérdame
							</span>
						</label>
						<a href='#' className='login__forgot-password'>
							¿Olvidaste tu contraseña?
						</a>
					</div>
					<button
						type='submit'
						className='login__btn'
						disabled={loading}
						onClick={(e) => {
							if (localErrors.email || localErrors.password) {
								// eslint-disable-next-line @typescript-eslint/no-explicit-any
								handleLocalSubmit(e as any);
							}
						}}
					>
						{loading ? 'Cargando...' : 'Iniciar sesión'}
					</button>

					{success && (
						<p className='login__success-message show' aria-live='polite'>
							¡Login exitoso!
						</p>
					)}
				</form>
			</div>
		</div>
	);
};

export default LoginPageView;

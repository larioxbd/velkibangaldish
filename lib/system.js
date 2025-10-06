'use client';
import { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { useRouter, usePathname } from 'next/navigation';

const SystemContext = createContext(null);
export const useSystem = function () {
	return useContext(SystemContext);
};



const bnDigits = '০১২৩৪৫৬৭৮৯';
const n = function(num){
	return num.toString().replace(/(\d)/g, (d) => bnDigits[d]);
}

export default function System({ children, defaultSettings }) {
	const router = useRouter();
	const [isDarkMode, setIsDarkMode] = useState(false);
	const [loading, setLoading] = useState(false);

	const [user, setUser] = useState(null);
	const [settings, setSettings] = useState(defaultSettings);

	const toggleTheme = () => {
		const newMode = !isDarkMode;
		setIsDarkMode(newMode);
		localStorage.setItem('theme', newMode ? 'dark' : 'light');
		document.documentElement.classList.toggle('dark', newMode);
	};

	useEffect(() => {
		// Check for saved theme or default to system preference
		const savedTheme = localStorage.getItem('theme');
		const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
		const shouldBeDark = savedTheme === 'dark' || (!savedTheme && systemDark);

		setIsDarkMode(shouldBeDark);
		document.documentElement.classList.toggle('dark', shouldBeDark);
	}, []);

	const context = useMemo(
		() => ({
			n,
			isDarkMode,
			toggleTheme,
			router,
			usePathname,
			settings,
			setSettings,
			loading,
			setLoading,
			user,
			setUser,
		}),
		[isDarkMode, settings, loading, user]
	);

	return <SystemContext.Provider value={context}>{children}</SystemContext.Provider>;
}

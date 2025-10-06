import { useEffect, useRef, useState } from 'react';
import { useSystem } from '@/lib/system';

import defaultConfig from './config';

const loadTinyMCEScript = () => {
	return new Promise((resolve, reject) => {
		if (window.tinymce) {
			return resolve(window.tinymce);
		}

		const script = document.createElement('script');
		script.src = '/tinymce/tinymce.js'; // Use your Tiny API key
		script.onload = () => resolve(window.tinymce);
		script.onerror = reject;
		document.head.appendChild(script);
	});
};

export default function TextEditor({ defaultValue, onChange = new Function(), editorRef, height = 300, ...rest }) {
	const elementRef = useRef(null);
	const { isDarkMode } = useSystem();
	const [editorValue, setEditValue] = useState('');

	useEffect(() => {
		onChange(editorValue);
	}, [editorValue]);

	useEffect(() => {
		if (typeof window === 'undefined') return;

		loadTinyMCEScript().then((tinymce) => {
			tinymce.init(
				Object.assign(
					{
						height,
						target: elementRef.current,
						skin: isDarkMode ? 'oxide-dark' : 'oxide',
						content_css: isDarkMode ? 'dark' : 'default',
						setup: (editor) => {
							if (editorRef) {
								editorRef.current = editor;
							}

							editor.on('Change KeyUp SetContent', () => {
								setEditValue(editor.getContent());
							});

							if (defaultValue) {
								editor.on('init', () => {
									editor.setContent(defaultValue);
								});
							}
						},
					},
					defaultConfig
				)
			);
		});

		return () => {
			if (window.tinymce) {
				window.tinymce.remove();
			}
		};
	}, [isDarkMode]);
	return (
		<textarea
			ref={elementRef}
			{...rest}
		/>
	);
}

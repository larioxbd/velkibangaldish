const plugins = [
	'preview',
	'importcss',
	'searchreplace',
	'autolink',
	'autosave',
	'save',
	'directionality',
	'code',
	'visualblocks',
	'visualchars',
	'fullscreen',
	'image',
	'link',
	'media',
	'codesample',
	'table',
	'charmap',
	'pagebreak',
	'nonbreaking',
	'anchor',
	'insertdatetime',
	'advlist',
	'lists',
	'wordcount',
	'help',
	'charmap',
	'quickbars',
	'emoticons',
	'accordion',
].join(' ');

const menubar = ['file', 'edit', 'view', 'insert', 'format', 'tools', 'table', 'help'].join(' ');

const toolbar = [
	['undo', 'redo'],
	['bold', 'italic', 'underline', 'strikethrough'],
	['link', 'image', 'media'],
	['align', 'numlist', 'bullist'],
	['lineheight', 'outdent', 'indent', 'forecolor', 'backcolor', 'removeformat'],
	['blocks', 'fontfamily', 'fontsize'],
	['accordion', 'accordionremove'],
	['charmap', 'emoticons'],
	['code', 'fullscreen', 'preview'],
	['save', 'print'],
	['pagebreak', 'anchor', 'codesample'],
	['ltr', 'rtl'],
]
	.map((v) => v.join(' '))
	.join(' | ');


const defaultConfig = {
	plugins,
	paste_as_text: true,
	menubar,
	toolbar,
	autosave_ask_before_unload: true,
	autosave_interval: '30s',
	autosave_prefix: '{path}{query}-{id}-',
	autosave_restore_when_empty: false,
	autosave_retention: '2m',
	image_advtab: true,
	image_class_list: [
		{ title: 'None', value: '' },
		{ title: 'Some class', value: 'class-name' },
	],
	importcss_append: true,
	image_caption: true,
	quickbars_selection_toolbar: 'bold italic | quicklink h2 h3 blockquote quickimage quicktable',
	noneditable_class: 'mceNonEditable',
	toolbar_mode: 'sliding',
	contextmenu: 'link image table',
	content_style: 'body { font-family:Solaimani,Arial,sans-serif; font-size:16px }',
	icons_url: '/tinymce/icons/default/icons.js',
	base_url: '/tinymce',
};

export default defaultConfig;

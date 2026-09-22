const defaultConfig = require('@wordpress/scripts/config/webpack.config')

module.exports = {
	...defaultConfig,
	entry: {
		'archive-dog': './src/js/archive-dog.js',
		'archive-shelter': './src/js/archive-shelter.js',
		'single-dog': './src/js/single-dog.js',
		'single-shelter': './src/js/single-shelter.js',
		'how-it-works': './src/js/how-it-works.js',
		'notification': './src/js/modules/notification.js',
        'style': './scss/style.scss',  
	},
}

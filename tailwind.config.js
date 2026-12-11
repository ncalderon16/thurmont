module.exports = {
    mode: 'jit',
    content: [
        './_site/**/*.html',
        './_site/**/*.js',
        'node_modules/preline/dist/*.js',
    ],
    theme: {
      extend: {
        // Taken from the logo: purples, gold, and pale lavender backgrounds.
        colors: {
          plum: {
            600: '#64489b',
            700: '#573d8c',
            800: '#3f2b72',
            900: '#2a1d4d',
            950: '#1f1633',
          },
          gold: '#ffb41f',
          mist: {
            100: '#f3f0f6',
            200: '#e8e4ee',
          },
        },
      },
    },
    daisyui: {
      themes: ['light'],
    },
    tailwindcss: {
      themes: ['light'],
    },
    plugins: [
        require('daisyui'),
        require('preline/plugin'),
    ],
}
const path = require('path');

module.exports = (env, argv) => {
    let production = argv.mode === 'production';

    return {
        watch: true,
        entry: {
            'js/tools-engine': path.resolve(__dirname, 'tools-engine.js')
            
        },

        output: {
            filename: '[name].js',
            path: path.resolve(__dirname, '../assets')
        },
        resolve: {
            extensions: ['.js', '.jsx', '.json']
        },

        module: {
            rules: [
                {
                    test: /\.jsx?$/,
                    exclude: /node_modules/,
                    use: {
                        loader: 'babel-loader',
                        options: {
                          presets: ['@babel/preset-env'],
                          plugins: ['@babel/plugin-transform-runtime']
                        }
                      }
                },
                {
                    test: /\.css$/,
                    use: [
                        { loader: 'style-loader' },
                        {
                            loader: 'css-loader',
                            options: {
                                modules: true
                            }
                        }
                    ]
                }
            ]
        }
    };
};



// const path = require('path');
// const MiniCssExtractPlugin = require('mini-css-extract-plugin');
// const webpack = require('webpack');
// const autoprefixer = require('autoprefixer');

// module.exports = (env, argv) => {
//     let production = argv.mode === 'production';

//     return {
//         watch: true,
//         devtool: '#eval-source-map',
//         entry: {
//             'js/admin': path.resolve(__dirname, 'tools-engine.js'),
//             leadstyle: './styles/ultimate_custom_fields.scss'
//         },

//         output: {
//             filename: '[name].js',
//             path: path.resolve(__dirname, '../assets')
//         },

//         optimization: {
//             splitChunks: {
//                 chunks: 'all'
//             }
//         },

//         devtool: production ? '' : 'source-map',

//         resolve: {
//             extensions: ['.js', '.jsx', '.json']
//         },

//         module: {
//             rules: [
//                 {
//                     test: /\.jsx?$/,
//                     exclude: /node_modules/,
//                     loader: 'babel-loader'
//                 },
//                 {
//                     test: /\.scss$/,
//                     use: [
//                         MiniCssExtractPlugin.loader,
//                         {
//                             loader: 'css-loader'
//                         },
//                         {
//                             loader: 'postcss-loader',
//                             options: {
//                                 autoprefixer: {
//                                     grid: true,
//                                     browsers: [
//                                         '> 1%',
//                                         'last 2 versions',
//                                         'IE 10'
//                                     ],
//                                     plugins: [require('autoprefixer')]
//                                 }
//                                 // plugins: () => [autoprefixer]
//                             }
//                         },
//                         {
//                             loader: 'sass-loader'
//                         }
//                     ]
//                 },
//                 {
//                     test: /\.(png|jpg|gif)$/i,
//                     use: [
//                         {
//                             loader: 'url-loader',
//                             options: {
//                                 limit: 8192
//                             }
//                         }
//                     ]
//                 }
//             ]
//         },
//         plugins: [
//             new MiniCssExtractPlugin({
//                 filename: '../assets/css/ultimate_custom_fields.css'
//             }),
//             new webpack.LoaderOptionsPlugin({
//                 options: {
//                     postcss: [autoprefixer()]
//                 }
//             })
//         ]
//     };
// };

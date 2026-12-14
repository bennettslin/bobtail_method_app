import webpack from 'webpack'
import {
    getIsProductionBuild,
    getIsRuntimeBuild,
} from './src/utils/server'

export const onCreateWebpackConfig = ({ actions, getConfig }) => {

    // Get primitive value of current date and time.
    const buildDateTime = new Date().valueOf()

    // Silence annoying warning.
    const config = getConfig()
    const miniCssExtractPlugin = config.plugins.find(
        plugin => plugin.constructor.name === 'MiniCssExtractPlugin',
    )
    if (miniCssExtractPlugin) {
        miniCssExtractPlugin.options.ignoreOrder = true
    }

    actions.setWebpackConfig({
        plugins: [
            // Define global constant at compile time.
            new webpack.DefinePlugin({
                BUILD_DATE_TIME: buildDateTime,
                IS_RUNTIME: getIsRuntimeBuild(),
                IS_PRODUCTION: getIsProductionBuild(),
            }),
        ],
        resolve: {
            // Import from files without specifying extensions.
            extensions: ['.js', '.jsx', '.scss'],
        },
    })
}

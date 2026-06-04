const config = {
    default: {
        paths: ['e2e/**/*.feature'],
        requireModule: ['ts-node/register'],
        require: ['e2e/features/**/*.ts', 'e2e/steps/**/*.ts'],
        format: ['progress-bar', 'html:cucumber-report.html'],
        publishQuiet: true
    }
};

module.exports = config;

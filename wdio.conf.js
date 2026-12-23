exports.config = {

    runner: 'local',

    specs: [
        './features/**/*.feature'
    ],

    maxInstances: 1,

    capabilities: [{
        browserName: 'chrome'
    }],

    logLevel: 'info',

    baseUrl: 'https://the-internet.herokuapp.com',

    waitforTimeout: 10000,

    connectionRetryTimeout: 120000,

    connectionRetryCount: 3,

    framework: 'cucumber',

    reporters: ['spec'],

    cucumberOpts: {
        require: [
            './test/step-definitions/**/*.js'
        ],
        backtrace: false,
        requireModule: [],
        dryRun: false,
        failFast: false,
        snippets: true,
        source: true,
        strict: true,
        tagExpression: '',
        timeout: 60000,
        ignoreUndefinedDefinitions: false
    }
};
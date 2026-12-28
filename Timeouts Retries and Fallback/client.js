
const API = '/api/data';
const TIMEOUT = 2000;
const MAX_RETRIES = 3;

let lastSuccessfulResult = null;

const log = document.getElementById('log');
const status = document.getElementById('status');
const results = document.getElementById('results');

function writeLog(message) {
    log.textContent += message + '\n';
    log.scrollTop = log.scrollHeight;
}

// Request without protection
async function normalRequest() {
    try {
        const response = await fetch(API);

        if (!response.ok) {
            throw new Error('HTTP ' + response.status);
        }

        const data = await response.json();

        return { type: 'success', data };

    } catch (error) {
        return { type: 'failed' };
    }
}

// Request with timeout, retries and fallback
async function protectedRequest() {

    for (let attempt = 0; attempt <= MAX_RETRIES; attempt++) {

        const controller = new AbortController();

        const timer = setTimeout(() => {
            controller.abort();
        }, TIMEOUT);

        try {
            const response = await fetch(API, {
                signal: controller.signal
            });

            if (!response.ok) {
                throw new Error('HTTP ' + response.status);
            }

            const data = await response.json();

            lastSuccessfulResult = data;

            return { type: 'success', data };

        } catch (error) {
            writeLog(
                `Attempt ${attempt + 1}: ${error.message}`
            );

        } finally {
            clearTimeout(timer);
        }
    }

    if (lastSuccessfulResult !== null) {
        return {
            type: 'fallback',
            data: lastSuccessfulResult
        };
    }

    return { type: 'failed' };
}

function setButtonsDisabled(disabled) {
    document.querySelectorAll('button').forEach(button => {
        button.disabled = disabled;
    });
}

// Run an experiment of 20 requests
async function runExperiment(useProtection) {

    setButtonsDisabled(true);
    log.textContent = '';

    const method = useProtection
        ? 'With Protection'
        : 'Without Protection';

    const counts = {
        success: 0,
        failed: 0,
        fallback: 0
    };

    try {
        for (let i = 1; i <= 20; i++) {

            status.textContent = `Running request ${i}/20`;

            const result = useProtection
                ? await protectedRequest()
                : await normalRequest();

            counts[result.type]++;

            writeLog(
                `Request ${i}: ${result.type.toUpperCase()}`
            );
        }

        const row = results.insertRow();

        [
            method,
            20,
            counts.success,
            counts.failed,
            counts.fallback
        ].forEach(value => {
            row.insertCell().textContent = value;
        });

        status.textContent = 'Experiment completed.';

    } finally {
        setButtonsDisabled(false);
    }
}

document.getElementById('baseline').onclick = () => {
    runExperiment(false);
};

document.getElementById('protected').onclick = () => {
    runExperiment(true);
};

// Single request for offline testing
document.getElementById('offline').onclick = async () => {

    setButtonsDisabled(true);
    status.textContent = 'Testing protected request...';

    try {
        const result = await protectedRequest();

        writeLog(`Single test: ${result.type.toUpperCase()}`);

        if (result.data) {
            writeLog(JSON.stringify(result.data));
        }

        status.textContent = `Result: ${result.type}`;

    } finally {
        setButtonsDisabled(false);
    }
};

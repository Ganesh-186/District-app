pipeline {
    agent any

    options {
        skipDefaultCheckout(true)
    }

    environment {
        CI = 'true'
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Install dependencies') {
            steps {
                bat 'npm ci'
            }
        }

        stage('Install Playwright browser') {
            steps {
                bat 'npx.cmd playwright install chromium'
            }
        }

        stage('Run Playwright tests') {
            steps {
                bat 'npx.cmd playwright test --project=chromium'
            }
        }
    }

    post {
        always {
            archiveArtifacts artifacts: 'playwright-report/**, test-results/**',
                allowEmptyArchive: true
        }
    }
}

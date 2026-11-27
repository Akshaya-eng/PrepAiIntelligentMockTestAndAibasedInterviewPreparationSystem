
pipeline {
    agent any

    stages {

        stage('Checkout') {
            steps {
                echo 'Fetching PrepAI source code from GitHub'
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                echo 'Installing project dependencies'
                bat 'npm install'
            }
        }

        stage('Build') {
            steps {
                echo 'Building PrepAI frontend'
                bat 'npm run build'
            }
        }
    }

    post {
        success {
            echo 'PrepAI build completed successfully!'
        }

        failure {
            echo 'PrepAI build failed. Check console output.'
        }
    }
}

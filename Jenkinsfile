pipeline {
    agent any

    stages {

        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Build Docker Image') {
            steps {
                bat 'docker build -t employee-app:v1 .'
            }
        }

        stage('Stop Old Container') {
            steps {
                bat '''
                docker stop employee || exit 0
                docker rm employee || exit 0
                '''
            }
        }

        stage('Run Docker Container') {
            steps {
                bat 'docker run -d -p 8000:8000 --name employee employee-app:v1'
            }
        }
    }
}
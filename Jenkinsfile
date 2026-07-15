pipeline {

    agent any

    stages {

        stage('Clone') {

            steps {

                checkout scm

            }

        }

        stage('Install Backend') {

            steps {

                sh '''

                cd backend

                npm install

                '''

            }

        }

        stage('Restart Backend') {

            steps {

                sh '''

                ssh ubuntu@BACKEND_PRIVATE_IP '

                cd ~/three-tier-app/backend

                npm install

                pm2 restart app || pm2 start server.js --name app

                '

                '''

            }

        }

    }

}
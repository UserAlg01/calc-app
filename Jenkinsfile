pipeline {
    agent any

    stages {
        stage('Install dependencies') {
            steps {
                sh 'npm ci'
            }
        }

        stage('Run Jest tests') {
            steps {
                sh 'npm test'
            }
        }

        stage('Deploy') {
            steps {
                sh '''
                    rsync -av --delete \
                      --exclude node_modules \
                      --exclude .git \
                      ./ /opt/calc-app/

                    cd /opt/calc-app
                    npm ci --omit=dev

                    pm2 restart calc-app || pm2 start src/app.js --name calc-app
                    pm2 save
                '''
            }
        }
    }
}
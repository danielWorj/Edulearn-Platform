
        //alert('Le script uploadcomponent.js a été chargé avec succès.');
        // Utilitaire: Formater la taille du fichier
        function formatFileSize(bytes) {
            if (bytes === 0) return '0 Bytes';
            const k = 1024;
            const sizes = ['Bytes', 'KB', 'MB', 'GB'];
            const i = Math.floor(Math.log(bytes) / Math.log(k));
            return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
        }

        // Utilitaire: Valider le type de fichier
        function validateFileType(file, allowedTypes) {
            return allowedTypes.some(type => {
                if (type.includes('/*')) {
                    return file.type.startsWith(type.split('/')[0]);
                }
                return file.type === type;
            });
        }

        // Utilitaire: Valider la taille du fichier
        function validateFileSize(file, maxSizeMB) {
            return file.size <= maxSizeMB * 1024 * 1024;
        }

        // Simuler l'upload avec barre de progression
        function simulateUpload(progressId, onComplete) {
            const progressBar = document.querySelector(`#${progressId} .progress-bar`);
            const progressContainer = document.getElementById(progressId);
            progressContainer.classList.add('active');
            
            let progress = 0;
            const interval = setInterval(() => {
                progress += Math.random() * 30;
                if (progress >= 100) {
                    progress = 100;
                    clearInterval(interval);
                    setTimeout(() => {
                        progressContainer.classList.remove('active');
                        if (onComplete) onComplete();
                    }, 500);
                }
                progressBar.style.width = progress + '%';
                progressBar.textContent = Math.round(progress) + '%';
            }, 200);
        }

        // Afficher un message de statut
        function showStatus(statusId, message, isSuccess) {
            const statusEl = document.getElementById(statusId);
            statusEl.textContent = message;
            statusEl.className = 'upload-status active ' + (isSuccess ? 'success' : 'error');
            setTimeout(() => {
                statusEl.classList.remove('active');
            }, 5000);
        }

        // ===== PHOTO DE PROFIL =====
        const photoInput = document.getElementById('photoInput');
        const photoUploadArea = document.getElementById('photoUploadArea');

        photoInput.addEventListener('change', function(e) {
            handlePhotoUpload(e.target.files[0]);
        });

        // Drag & Drop pour photo
        ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
            photoUploadArea.addEventListener(eventName, preventDefaults, false);
        });

        function preventDefaults(e) {
            e.preventDefault();
            e.stopPropagation();
        }

        ['dragenter', 'dragover'].forEach(eventName => {
            photoUploadArea.addEventListener(eventName, () => {
                photoUploadArea.classList.add('dragover');
            });
        });

        ['dragleave', 'drop'].forEach(eventName => {
            photoUploadArea.addEventListener(eventName, () => {
                photoUploadArea.classList.remove('dragover');
            });
        });

        photoUploadArea.addEventListener('drop', function(e) {
            const file = e.dataTransfer.files[0];
            handlePhotoUpload(file);
        });

        function handlePhotoUpload(file) {
            if (!file) return;

            // Validation
            const allowedTypes = ['image/jpeg', 'image/png', 'image/jpg'];
            if (!validateFileType(file, allowedTypes)) {
                showStatus('photoStatus', '❌ Format non accepté. Utilisez JPG, PNG ou JPEG.', false);
                return;
            }

            if (!validateFileSize(file, 5)) {
                showStatus('photoStatus', '❌ Fichier trop volumineux. Taille maximale: 5 MB.', false);
                return;
            }

            // Ajouter classe uploading
            photoUploadArea.classList.add('uploading');

            // Simuler l'upload
            simulateUpload('photoProgress', () => {
                // Prévisualisation
                const reader = new FileReader();
                reader.onload = function(e) {
                    document.getElementById('photoImage').src = e.target.result;
                    document.getElementById('photoName').textContent = file.name;
                    document.getElementById('photoSize').textContent = formatFileSize(file.size);
                    document.getElementById('photoPreview').classList.add('active');
                    photoUploadArea.classList.remove('uploading');
                    showStatus('photoStatus', '✓ Photo téléchargée avec succès !', true);
                };
                reader.readAsDataURL(file);
            });
        }

        // ===== CARTE NATIONALE D'IDENTITÉ =====
        const cniInput = document.getElementById('cniInput');
        const cniUploadArea = document.getElementById('cniUploadArea');

        cniInput.addEventListener('change', function(e) {
            handleCNIUpload(e.target.files[0]);
        });

        // Drag & Drop pour CNI
        ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
            cniUploadArea.addEventListener(eventName, preventDefaults, false);
        });

        ['dragenter', 'dragover'].forEach(eventName => {
            cniUploadArea.addEventListener(eventName, () => {
                cniUploadArea.classList.add('dragover');
            });
        });

        ['dragleave', 'drop'].forEach(eventName => {
            cniUploadArea.addEventListener(eventName, () => {
                cniUploadArea.classList.remove('dragover');
            });
        });

        cniUploadArea.addEventListener('drop', function(e) {
            const file = e.dataTransfer.files[0];
            handleCNIUpload(file);
        });

        function handleCNIUpload(file) {
            if (!file) return;

            // Validation
            const allowedTypes = ['image/jpeg', 'image/png', 'image/jpg', 'application/pdf'];
            if (!validateFileType(file, allowedTypes)) {
                showStatus('cniStatus', '❌ Format non accepté. Utilisez JPG, PNG ou PDF.', false);
                return;
            }

            if (!validateFileSize(file, 10)) {
                showStatus('cniStatus', '❌ Fichier trop volumineux. Taille maximale: 10 MB.', false);
                return;
            }

            cniUploadArea.classList.add('uploading');

            simulateUpload('cniProgress', () => {
                document.getElementById('cniName').textContent = file.name;
                document.getElementById('cniSize').textContent = formatFileSize(file.size);

                // Si c'est une image, afficher la prévisualisation
                if (file.type.startsWith('image/')) {
                    const reader = new FileReader();
                    reader.onload = function(e) {
                        const imgEl = document.getElementById('cniImage');
                        imgEl.src = e.target.result;
                        imgEl.style.display = 'block';
                    };
                    reader.readAsDataURL(file);
                } else {
                    document.getElementById('cniImage').style.display = 'none';
                }

                document.getElementById('cniPreview').classList.add('active');
                cniUploadArea.classList.remove('uploading');
                showStatus('cniStatus', '✓ CNI téléchargée avec succès !', true);
            });
        }

        // ===== DIPLÔME =====
        const diplomeInput = document.getElementById('diplomeInput');
        const diplomeUploadArea = document.getElementById('diplomeUploadArea');
        let diplomeFiles = [];

        diplomeInput.addEventListener('change', function(e) {
            handleDiplomeUpload(Array.from(e.target.files));
        });

        // Drag & Drop pour diplôme
        ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
            diplomeUploadArea.addEventListener(eventName, preventDefaults, false);
        });

        ['dragenter', 'dragover'].forEach(eventName => {
            diplomeUploadArea.addEventListener(eventName, () => {
                diplomeUploadArea.classList.add('dragover');
            });
        });

        ['dragleave', 'drop'].forEach(eventName => {
            diplomeUploadArea.addEventListener(eventName, () => {
                diplomeUploadArea.classList.remove('dragover');
            });
        });

        diplomeUploadArea.addEventListener('drop', function(e) {
            const files = Array.from(e.dataTransfer.files);
            handleDiplomeUpload(files);
        });

        function handleDiplomeUpload(files) {
            if (!files || files.length === 0) return;

            const allowedTypes = ['image/jpeg', 'image/png', 'image/jpg', 'application/pdf'];
            const validFiles = [];

            for (let file of files) {
                if (!validateFileType(file, allowedTypes)) {
                    showStatus('diplomeStatus', `❌ ${file.name}: Format non accepté.`, false);
                    continue;
                }

                if (!validateFileSize(file, 10)) {
                    showStatus('diplomeStatus', `❌ ${file.name}: Fichier trop volumineux.`, false);
                    continue;
                }

                validFiles.push(file);
            }

            if (validFiles.length === 0) return;

            diplomeUploadArea.classList.add('uploading');

            simulateUpload('diplomeProgress', () => {
                diplomeFiles = [...diplomeFiles, ...validFiles];
                displayDiplomeFiles();
                diplomeUploadArea.classList.remove('uploading');
                showStatus('diplomeStatus', `✓ ${validFiles.length} document(s) téléchargé(s) avec succès !`, true);
            });
        }

        function displayDiplomeFiles() {
            const listEl = document.getElementById('diplomeList');
            listEl.innerHTML = '';

            diplomeFiles.forEach((file, index) => {
                const card = document.createElement('div');
                card.className = 'preview-card mb-3';
                
                let imagePreview = '';
                if (file.type.startsWith('image/')) {
                    const reader = new FileReader();
                    reader.onload = function(e) {
                        const img = card.querySelector('.preview-image');
                        if (img) {
                            img.src = e.target.result;
                            img.style.display = 'block';
                        }
                    };
                    reader.readAsDataURL(file);
                    imagePreview = '<img class="preview-image" src="" alt="Diplôme" style="display: none;">';
                } else {
                    imagePreview = '<div class="text-center mb-3"><i class="document-icon fas fa-file-pdf"></i></div>';
                }

                card.innerHTML = `
                    ${imagePreview}
                    <div class="preview-info">
                        <div>
                            <div class="file-name">${file.name}</div>
                            <div class="file-size">${formatFileSize(file.size)}</div>
                        </div>
                    </div>
                    <div class="preview-actions">
                        <button class="btn-remove" onclick="removeDiplomeFile(${index})">
                            <i class="fas fa-trash me-2"></i>Supprimer ce document
                        </button>
                    </div>
                `;

                listEl.appendChild(card);
            });

            document.getElementById('diplomePreview').classList.add('active');
        }

        function removeDiplomeFile(index) {
            if (confirm('Voulez-vous vraiment supprimer ce document ?')) {
                diplomeFiles.splice(index, 1);
                if (diplomeFiles.length === 0) {
                    document.getElementById('diplomePreview').classList.remove('active');
                } else {
                    displayDiplomeFiles();
                }
            }
        }

        // Fonction de suppression globale
        function removeFile(type) {
            if (!confirm('Voulez-vous vraiment supprimer ce fichier ?')) return;

            if (type === 'photo') {
                photoInput.value = '';
                document.getElementById('photoPreview').classList.remove('active');
            } else if (type === 'cni') {
                cniInput.value = '';
                document.getElementById('cniPreview').classList.remove('active');
            }
        }
    
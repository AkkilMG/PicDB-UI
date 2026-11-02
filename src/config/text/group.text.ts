export const enGroup = {
    // Main group page
    main: {
        title: "Share Images in Private Groups",
        subtitle: "Create a secure private group with code and password, then share images with your friends.",
        welcome: ["Welcome,", "Change Name"],
        loading: "Loading..."
    },
    
    // Group creation/joining cards
    cards: {
        create: {
            title: "Create a Group",
            description: "Start a new secure group for sharing images",
            button: "Create Group"
        },
        join: {
            title: "Join a Group",
            description: "Enter code and password to join an existing group",
            button: "Join Group"
        }
    },
    
    // Your groups section
    groups: {
        title: "Your Groups",
        subtitle: "Click on any group to continue sharing images",
        noGroups: "No groups yet. Create or join your first group to get started.",
        groupRoom: "Group Room",
        openChat: "Open Chat",
        remove: "Remove Group",
        removeConfirm: {
            title: "Remove Group",
            description: "Are you sure you want to remove this group from your list? You can always rejoin later using the group code and password.",
            cancel: "Cancel",
            confirm: "Remove"
        },
        removed: {
            title: "Group removed",
            description: "Group has been removed from your list."
        }
    },
    
    // Group header
    header: {
        members: "members",
        images: "images",
        upload: "Upload",
        search: "Search images or users...",
        groupDashboard: "Group Dashboard"
    },
    
    // Group dashboard
    dashboard: {
        loadingGroup: "Loading group...",
        invalidGroup: "Invalid group or access denied",
        failedToLoad: "Failed to load group. Redirecting to home...",
        noImages: "Images shared in the chat will appear here"
    },
    
    // Gallery view
    gallery: {
        searchPlaceholder: "Search images or users...",
        noImagesMatch: "No images match your search",
        viewModes: {
            grid: "Grid View",
            list: "List View"
        }
    },
    
    // Group info sidebar
    info: {
        title: "Group Info",
        members: "Members",
        groupCode: "Group Code",
        noMembers: "No members found",
        joined: "Joined"
    },
    
    // Actions
    actions: {
        create: "Create",
        join: "Join",
        cancel: "Cancel",
        save: "Save",
        update: "Update",
        delete: "Delete",
        rename: "Rename",
        close: "Close",
        back: "Back",
        download: "Download"
    },
    
    // File operations
    file: {
        download: "Download",
        view: "View",
        delete: "Delete",
        share: "Share",
        size: "File size",
        type: "Type",
        uploadedBy: "Uploaded by"
    },
    
    // Status messages
    status: {
        uploading: "Uploading...",
        updating: "Updating...",
        loading: "Loading...",
        success: "Success",
        error: "Error"
    },
    
    // Modals
    modals: {
        username: {
            title: "Welcome to Group Room",
            description: "Choose how you want to get started. This will be your identity in group rooms.",
            nameLabel: "Your Name",
            namePlaceholder: "Enter your display name",
            continue: "Continue",
            wait: "wait...",
            tabs: {
                username: "Username",
                token: "Token",
                google: "Google",
            },
            tokenTab: {
                title: "Sign in with Token",
                description: "Enter the one-time pairing token generated from your account on another device.",
                label: "Pairing Token",
                placeholder: "Paste your pairing token",
                submit: "Sign in",
                submitting: "Verifying...",
                error: "Invalid or expired token.",
            },
            googleTab: {
                title: "Sign in with Google",
                description: "Use your Google account to instantly access your groups across all devices.",
                button: "Sign in with Google",
                submitting: "Redirecting...",
            },
        },
        createGroup: {
            title: "Create New Group",
            titleSuccess: "Group Created Successfully!",
            description: "Create a secure private group for sharing images with friends.",
            descriptionSuccess: "Share these credentials with others so they can join your group.",
            nameLabel: "Group Name",
            namePlaceholder: "Enter group name",
            passwordLabel: "Password",
            passwordPlaceholder: "Enter group password",
            creating: "Creating...",
            create: "Create Group",
            successTitle: "Group created successfully!",
            successDescription: "Share the code and password with others to let them join.",
            groupCode: "Group Code",
            password: "Password",
            important: "Important:",
            shareNote: "Both the code and password are required to join the group. Make sure to share both with your friends.",
            enterGroup: "Enter Group",
            copied: "copied!"
        },
        joinGroup: {
            title: "Join an Existing Group",
            description: "Joining as {username}. Enter the group code and password to join.",
            codeLabel: "Group Code",
            codePlaceholder: "Enter 6-character group code",
            passwordLabel: "Password",
            passwordPlaceholder: "Enter group password",
            cancel: "Cancel",
            joining: "Joining...",
            join: "Join Group"
        },
        upload: {
            title: "Upload Image to Group",
            description: "Select images to share with the group.",
            click: "Click to select an image",
            tap: "Tap to select image",
            format: "PNG, JPG, GIF up to 60MB",
            share: "Will be shared as {username}",
            uploaded: "uploaded",
            choose: "Choose Different",
            change: "Change Image",
            uploading: "Uploading",
            upload: "Upload Images",
            shareImg: "Share Image",
            sharee: "Share",
        },
        groupList: {
            noShared: "No images shared yet",
            noSharedDesc: "Upload an image to get started",
            image: "Image",
            user: "User",
            date: "Date",
            size: "Size",
            actions: "Actions",
            shared: "Shared Images",
            list: "List",
            grid: "Grid",
        },
        image: {
            shared: "Shared by",
            download: "Download",
        },
        share: {
            title: "Share Group",
            description: "Share this group code and password with others to let them join.",
            groupCode: "Group Code",
            password: "Password",
            copyCode: "Copy Code",
            copyPassword: "Copy Password",
            copied: "Copied!",
            shareInstructions: "Send these details to friends so they can join your group."
        }
    },

    // Extra strings for group-room components
    extra: {
        groupsList: {
            codeCopied: "Code copied!",
            codeCopiedDesc: "Group code has been copied to clipboard.",
            groupCode: "Group Code"
        },
        groupUploader: {
            fileTooLarge: "File too large",
            fileTooLargeDesc: "Please select an image under 60MB.",
            successTitle: "Image uploaded successfully!",
            successDescription: "{name} has been shared with the group.",
            failedTitle: "Upload failed",
            failedDescription: "There was an error uploading your image."
        },
        imageUploader: {
            fileTooLarge: "File too large",
            fileTooLargeDesc: "Please select an image under 60MB.",
            readyToSend: "Ready to send",
            clickToSelect: "Click to select an image to share",
            uploaded: "uploaded",
            uploading: "Uploading...",
            sendImage: "Send Image",
            failedTitle: "Upload failed",
            failedDescription: "There was an error uploading your image."
        },
        imageModal: {
            units: ["Bytes", "KB", "MB", "GB"],
            zeroBytes: "0 Bytes"
        },
        groupImageList: {
            bytes: " bytes",
            you: "You",
            image: "Image"
        },
        groupHeader: {
            namePlaceholder: "Enter group name",
            leave: "Leave"
        },
        groupStats: {
            namePlaceholder: "Enter group name",
            created: "Created",
            recently: "recently"
        },
        shareCode: {
            shareAccess: "Share Access",
            title: "Share Group Access",
            description: "Share the group code with others to let them join your group.",
            groupCode: "Group Code",
            copied: "Copied to clipboard!",
            tip: "Tip:",
            tipText: "Share this code with friends so they can join and start sharing images together!"
        },
        joinGroup: {
            successTitle: "Successfully joined group!",
            successDescription: "Welcome to the group room.",
            failedTitle: "Failed to join group",
            failedDescription: "Invalid credentials or group not found.",
            errorTitle: "Error",
            errorDescription: "Failed to join group. Please try again."
        },
        createGroup: {
            tryAgain: "Please try again.",
            failedDescription: "Failed to create group. Please try again.",
            copiedDescription: "Group {type} has been copied to clipboard."
        }
    }
}

export const esGroup = {
    // Página principal del grupo
    main: {
        title: "Compartir Imágenes en Grupos Privados",
        subtitle: "Crea un grupo privado seguro con código y contraseña, luego comparte imágenes con tus amigos.",
        welcome: ["Bienvenido,", "Cambiar Nombre"],
        loading: "Cargando..."
    },
    
    // Tarjetas de creación/unión de grupos
    cards: {
        create: {
            title: "Crear un Grupo",
            description: "Iniciar un nuevo grupo seguro para compartir imágenes",
            button: "Crear Grupo"
        },
        join: {
            title: "Unirse a un Grupo",
            description: "Ingresa código y contraseña para unirte a un grupo existente",
            button: "Unirse al Grupo"
        }
    },
    
    // Sección de tus grupos
    groups: {
        title: "Tus Grupos",
        subtitle: "Haz clic en cualquier grupo para continuar compartiendo imágenes",
        noGroups: "No hay grupos aún. Crea o únete a tu primer grupo para empezar.",
        groupRoom: "Sala de Grupo",
        openChat: "Abrir Chat",
        remove: "Eliminar Grupo",
        removeConfirm: {
            title: "Eliminar Grupo",
            description: "¿Estás seguro de que quieres eliminar este grupo de tu lista? Siempre puedes volver a unirte más tarde usando el código y contraseña del grupo.",
            cancel: "Cancelar",
            confirm: "Eliminar"
        },
        removed: {
            title: "Grupo eliminado",
            description: "El grupo ha sido eliminado de tu lista."
        }
    },
    
    // Encabezado del grupo
    header: {
        members: "miembros",
        images: "imágenes",
        upload: "Subir",
        search: "Buscar imágenes o usuarios...",
        groupDashboard: "Panel de Grupo"
    },
    
    // Panel del grupo
    dashboard: {
        loadingGroup: "Cargando grupo...",
        invalidGroup: "Grupo inválido o acceso denegado",
        failedToLoad: "Error al cargar grupo. Redirigiendo al inicio...",
        noImages: "Las imágenes compartidas en el chat aparecerán aquí"
    },
    
    // Vista de galería
    gallery: {
        searchPlaceholder: "Buscar imágenes o usuarios...",
        noImagesMatch: "No hay imágenes que coincidan con tu búsqueda",
        viewModes: {
            grid: "Vista de Cuadrícula",
            list: "Vista de Lista"
        }
    },
    
    // Barra lateral de información del grupo
    info: {
        title: "Información del Grupo",
        members: "Miembros",
        groupCode: "Código del Grupo",
        noMembers: "No se encontraron miembros",
        joined: "Unido"
    },
    
    // Acciones
    actions: {
        create: "Crear",
        join: "Unirse",
        cancel: "Cancelar",
        save: "Guardar",
        update: "Actualizar",
        delete: "Eliminar",
        rename: "Renombrar",
        close: "Cerrar",
        back: "Atrás",
        download: "Descargar"
    },
    
    // Operaciones de archivo
    file: {
        download: "Descargar",
        view: "Ver",
        delete: "Eliminar",
        share: "Compartir",
        size: "Tamaño del archivo",
        type: "Tipo",
        uploadedBy: "Subido por"
    },
    
    // Mensajes de estado
    status: {
        uploading: "Subiendo...",
        updating: "Actualizando...",
        loading: "Cargando...",
        success: "Éxito",
        error: "Error"
    },
    
    // Modales
    modals: {
        username: {
            title: "Bienvenido a la Sala de Grupo",
            description: "Elige cómo quieres empezar. Esta será tu identidad en las salas de grupo.",
            nameLabel: "Tu Nombre",
            namePlaceholder: "Ingresa tu nombre de usuario",
            continue: "Continuar",
            wait: "espera...",
            tabs: {
                username: "Usuario",
                token: "Token",
                google: "Google",
            },
            tokenTab: {
                title: "Iniciar sesión con Token",
                description: "Ingresa el token de emparejamiento de un solo uso generado desde tu cuenta en otro dispositivo.",
                label: "Token de Emparejamiento",
                placeholder: "Pega tu token de emparejamiento",
                submit: "Iniciar sesión",
                submitting: "Verificando...",
                error: "Token inválido o expirado.",
            },
            googleTab: {
                title: "Iniciar sesión con Google",
                description: "Usa tu cuenta de Google para acceder instantáneamente a tus grupos en todos los dispositivos.",
                button: "Iniciar sesión con Google",
                submitting: "Redirigiendo...",
            },
        },
        createGroup: {
            title: "Crear Nuevo Grupo",
            titleSuccess: "¡Grupo Creado Exitosamente!",
            description: "Crea un grupo privado seguro para compartir imágenes con amigos.",
            descriptionSuccess: "Comparte estas credenciales con otros para que puedan unirse a tu grupo.",
            nameLabel: "Nombre del Grupo",
            namePlaceholder: "Ingresa el nombre del grupo",
            passwordLabel: "Contraseña",
            passwordPlaceholder: "Ingresa la contraseña del grupo",
            creating: "Creando...",
            create: "Crear Grupo",
            successTitle: "¡Grupo creado exitosamente!",
            successDescription: "Comparte el código y contraseña con otros para que puedan unirse.",
            groupCode: "Código del Grupo",
            password: "Contraseña",
            important: "Importante:",
            shareNote: "Tanto el código como la contraseña son necesarios para unirse al grupo. Asegúrate de compartir ambos con tus amigos.",
            enterGroup: "Entrar al Grupo",
            copied: "¡copiado!"
        },
        joinGroup: {
            title: "Unirse a un Grupo Existente",
            description: "Uniéndose como {username}. Ingresa el código y contraseña del grupo para unirte.",
            codeLabel: "Código del Grupo",
            codePlaceholder: "Ingresa el código de 6 caracteres del grupo",
            passwordLabel: "Contraseña",
            passwordPlaceholder: "Ingresa la contraseña del grupo",
            cancel: "Cancelar",
            joining: "Uniéndose...",
            join: "Unirse al Grupo"
        },
        upload: {
            title: "Subir Imagen al Grupo",
            description: "Selecciona imágenes para compartir con el grupo.",
            click: "Haz clic para seleccionar una imagen",
            tap: "Toca para seleccionar imagen",
            format: "PNG, JPG, GIF hasta 60MB",
            share: "Se compartirá como {username}",
            uploaded: "subido",
            choose: "Elegir Diferente",
            change: "Cambiar Imagen",
            uploading: "Subiendo",
            upload: "Subir Imágenes",
            shareImg: "Compartir Imagen",
            sharee: "Compartir",
        },
        groupList: {
            noShared: "No se han compartido imágenes aún",
            noSharedDesc: "Sube una imagen para empezar",
            image: "Imagen",
            user: "Usuario",
            date: "Fecha",
            size: "Tamaño",
            actions: "Acciones",
            shared: "Imágenes Compartidas",
            list: "Lista",
            grid: "Cuadrícula",
        },
        image: {
            shared: "Compartido por",
            download: "Descargar",
        },
        share: {
            title: "Compartir Grupo",
            description: "Comparte este código y contraseña del grupo con otros para que puedan unirse.",
            groupCode: "Código del Grupo",
            password: "Contraseña",
            copyCode: "Copiar Código",
            copyPassword: "Copiar Contraseña",
            copied: "¡Copiado!",
            shareInstructions: "Envía estos detalles a tus amigos para que puedan unirse a tu grupo."
        }
    },

    // Cadenas adicionales para los componentes de la sala de grupo
    extra: {
        groupsList: {
            codeCopied: "¡Código copiado!",
            codeCopiedDesc: "El código del grupo se ha copiado al portapapeles.",
            groupCode: "Código del Grupo"
        },
        groupUploader: {
            fileTooLarge: "Archivo demasiado grande",
            fileTooLargeDesc: "Por favor selecciona una imagen menor a 60MB.",
            successTitle: "¡Imagen subida exitosamente!",
            successDescription: "{name} se ha compartido con el grupo.",
            failedTitle: "Error al subir",
            failedDescription: "Hubo un error al subir tu imagen."
        },
        imageUploader: {
            fileTooLarge: "Archivo demasiado grande",
            fileTooLargeDesc: "Por favor selecciona una imagen menor a 60MB.",
            readyToSend: "Listo para enviar",
            clickToSelect: "Haz clic para seleccionar una imagen para compartir",
            uploaded: "subido",
            uploading: "Subiendo...",
            sendImage: "Enviar Imagen",
            failedTitle: "Error al subir",
            failedDescription: "Hubo un error al subir tu imagen."
        },
        imageModal: {
            units: ["Bytes", "KB", "MB", "GB"],
            zeroBytes: "0 Bytes"
        },
        groupImageList: {
            bytes: " bytes",
            you: "Tú",
            image: "Imagen"
        },
        groupHeader: {
            namePlaceholder: "Ingresa el nombre del grupo",
            leave: "Salir"
        },
        groupStats: {
            namePlaceholder: "Ingresa el nombre del grupo",
            created: "Creado",
            recently: "recientemente"
        },
        shareCode: {
            shareAccess: "Compartir Acceso",
            title: "Compartir Acceso al Grupo",
            description: "Comparte el código del grupo con otros para permitirles unirse a tu grupo.",
            groupCode: "Código del Grupo",
            copied: "¡Copiado al portapapeles!",
            tip: "Consejo:",
            tipText: "¡Comparte este código con amigos para que puedan unirse y empezar a compartir imágenes juntos!"
        },
        joinGroup: {
            successTitle: "¡Te uniste al grupo exitosamente!",
            successDescription: "Bienvenido a la sala del grupo.",
            failedTitle: "Error al unirse al grupo",
            failedDescription: "Credenciales inválidas o grupo no encontrado.",
            errorTitle: "Error",
            errorDescription: "Error al unirse al grupo. Por favor intenta de nuevo."
        },
        createGroup: {
            tryAgain: "Por favor intenta de nuevo.",
            failedDescription: "Error al crear el grupo. Por favor intenta de nuevo.",
            copiedDescription: "El grupo {type} se ha copiado al portapapeles."
        }
    }
}

export const ruGroup = {
    // Главная страница группы
    main: {
        title: "Делитесь Изображениями в Частных Группах",
        subtitle: "Создайте безопасную частную группу с кодом и паролем, затем делитесь изображениями с друзьями.",
        welcome: ["Добро пожаловать,", "Изменить Имя"],
        loading: "Загрузка..."
    },
    
    // Карточки создания/присоединения к группам
    cards: {
        create: {
            title: "Создать Группу",
            description: "Начните новую безопасную группу для обмена изображениями",
            button: "Создать Группу"
        },
        join: {
            title: "Присоединиться к Группе",
            description: "Введите код и пароль для присоединения к существующей группе",
            button: "Присоединиться к Группе"
        }
    },
    
    // Раздел ваших групп
    groups: {
        title: "Ваши Группы",
        subtitle: "Нажмите на любую группу, чтобы продолжить делиться изображениями",
        noGroups: "Групп пока нет. Создайте или присоединитесь к первой группе, чтобы начать.",
        groupRoom: "Комната Группы",
        openChat: "Открыть Чат",
        remove: "Удалить Группу",
        removeConfirm: {
            title: "Удалить Группу",
            description: "Вы уверены, что хотите удалить эту группу из вашего списка? Вы всегда можете присоединиться позже, используя код и пароль группы.",
            cancel: "Отмена",
            confirm: "Удалить"
        },
        removed: {
            title: "Группа удалена",
            description: "Группа была удалена из вашего списка."
        }
    },
    
    // Заголовок группы
    header: {
        members: "участники",
        images: "изображения",
        upload: "Загрузить",
        search: "Поиск изображений или пользователей...",
        groupDashboard: "Панель Группы"
    },
    
    // Панель группы
    dashboard: {
        loadingGroup: "Загрузка группы...",
        invalidGroup: "Недействительная группа или доступ запрещен",
        failedToLoad: "Не удалось загрузить группу. Перенаправление на главную...",
        noImages: "Изображения, которыми поделились в чате, появятся здесь"
    },
    
    // Просмотр галереи
    gallery: {
        searchPlaceholder: "Поиск изображений или пользователей...",
        noImagesMatch: "Ни одно изображение не соответствует вашему поиску",
        viewModes: {
            grid: "Просмотр Сетки",
            list: "Просмотр Списка"
        }
    },
    
    // Боковая панель информации о группе
    info: {
        title: "Информация о Группе",
        members: "Участники",
        groupCode: "Код Группы",
        noMembers: "Участники не найдены",
        joined: "Присоединился"
    },
    
    // Действия
    actions: {
        create: "Создать",
        join: "Присоединиться",
        cancel: "Отмена",
        save: "Сохранить",
        update: "Обновить",
        delete: "Удалить",
        rename: "Переименовать",
        close: "Закрыть",
        back: "Назад",
        download: "Скачать"
    },
    
    // Операции с файлами
    file: {
        download: "Скачать",
        view: "Просмотреть",
        delete: "Удалить",
        share: "Поделиться",
        size: "Размер файла",
        type: "Тип",
        uploadedBy: "Загружен пользователем"
    },
    
    // Сообщения о статусе
    status: {
        uploading: "Загрузка...",
        updating: "Обновление...",
        loading: "Загрузка...",
        success: "Успешно",
        error: "Ошибка"
    },
    
    // Модальные окна
    modals: {
        username: {
            title: "Добро пожаловать в Комнату Группы",
            description: "Выберите, как вы хотите начать. Это будет ваша идентичность в групповых комнатах.",
            nameLabel: "Ваше Имя",
            namePlaceholder: "Введите ваше отображаемое имя",
            continue: "Продолжить",
            wait: "подождите...",
            tabs: {
                username: "Имя",
                token: "Токен",
                google: "Google",
            },
            tokenTab: {
                title: "Войти с помощью токена",
                description: "Введите одноразовый токен привязки, сгенерированный из вашего аккаунта на другом устройстве.",
                label: "Токен привязки",
                placeholder: "Вставьте ваш токен привязки",
                submit: "Войти",
                submitting: "Проверка...",
                error: "Недействительный или просроченный токен.",
            },
            googleTab: {
                title: "Войти через Google",
                description: "Используйте свой аккаунт Google для мгновенного доступа к группам на всех устройствах.",
                button: "Войти через Google",
                submitting: "Перенаправление...",
            },
        },
        createGroup: {
            title: "Создать Новую Группу",
            titleSuccess: "Группа Успешно Создана!",
            description: "Создайте безопасную частную группу для обмена изображениями с друзьями.",
            descriptionSuccess: "Поделитесь этими учетными данными с другими, чтобы они могли присоединиться к вашей группе.",
            nameLabel: "Название Группы",
            namePlaceholder: "Введите название группы",
            passwordLabel: "Пароль",
            passwordPlaceholder: "Введите пароль группы",
            creating: "Создание...",
            create: "Создать Группу",
            successTitle: "Группа успешно создана!",
            successDescription: "Поделитесь кодом и паролем с другими, чтобы позволить им присоединиться.",
            groupCode: "Код Группы",
            password: "Пароль",
            important: "Важно:",
            shareNote: "Как код, так и пароль необходимы для присоединения к группе. Убедитесь, что поделились и тем, и другим со своими друзьями.",
            enterGroup: "Войти в Группу",
            copied: "скопировано!"
        },
        joinGroup: {
            title: "Присоединиться к Существующей Группе",
            description: "Присоединение как {username}. Введите код и пароль группы для присоединения.",
            codeLabel: "Код Группы",
            codePlaceholder: "Введите 6-символьный код группы",
            passwordLabel: "Пароль",
            passwordPlaceholder: "Введите пароль группы",
            cancel: "Отмена",
            joining: "Присоединение...",
            join: "Присоединиться к Группе"
        },
        upload: {
            title: "Загрузить Изображение в Группу",
            description: "Выберите изображения для обмена с группой.",
            click: "Нажмите, чтобы выбрать изображение",
            tap: "Нажмите, чтобы выбрать изображение",
            format: "PNG, JPG, GIF до 60МБ",
            share: "Будет отправлено как {username}",
            uploaded: "загружено",
            choose: "Выбрать Другое",
            change: "Изменить Изображение",
            uploading: "Загрузка",
            upload: "Загрузить Изображения",
            shareImg: "Поделиться Изображением",
            sharee: "Поделиться",
        },
        groupList: {
            noShared: "Изображения еще не загружены",
            noSharedDesc: "Загрузите изображение, чтобы начать",
            image: "Изображение",
            user: "Пользователь",
            date: "Дата",
            size: "Размер",
            actions: "Действия",
            shared: "Общие Изображения",
            list: "Список",
            grid: "Сетка",
        },
        image: {
            shared: "Поделился",
            download: "Скачать",
        },
        share: {
            title: "Поделиться Группой",
            description: "Поделитесь этим кодом и паролем группы с другими, чтобы позволить им присоединиться.",
            groupCode: "Код Группы",
            password: "Пароль",
            copyCode: "Копировать Код",
            copyPassword: "Копировать Пароль",
            copied: "Скопировано!",
            shareInstructions: "Отправьте эти детали друзьям, чтобы они могли присоединиться к вашей группе."
        }
    },

    // Дополнительные строки для компонентов комнаты группы
    extra: {
        groupsList: {
            codeCopied: "Код скопирован!",
            codeCopiedDesc: "Код группы был скопирован в буфер обмена.",
            groupCode: "Код Группы"
        },
        groupUploader: {
            fileTooLarge: "Файл слишком большой",
            fileTooLargeDesc: "Пожалуйста, выберите изображение размером менее 60МБ.",
            successTitle: "Изображение успешно загружено!",
            successDescription: "{name} был опубликован в группе.",
            failedTitle: "Ошибка загрузки",
            failedDescription: "Произошла ошибка при загрузке изображения."
        },
        imageUploader: {
            fileTooLarge: "Файл слишком большой",
            fileTooLargeDesc: "Пожалуйста, выберите изображение размером менее 60МБ.",
            readyToSend: "Готово к отправке",
            clickToSelect: "Нажмите, чтобы выбрать изображение для отправки",
            uploaded: "загружено",
            uploading: "Загрузка...",
            sendImage: "Отправить Изображение",
            failedTitle: "Ошибка загрузки",
            failedDescription: "Произошла ошибка при загрузке изображения."
        },
        imageModal: {
            units: ["Байт", "КБ", "МБ", "ГБ"],
            zeroBytes: "0 Байт"
        },
        groupImageList: {
            bytes: " байт",
            you: "Вы",
            image: "Изображение"
        },
        groupHeader: {
            namePlaceholder: "Введите название группы",
            leave: "Выйти"
        },
        groupStats: {
            namePlaceholder: "Введите название группы",
            created: "Создан",
            recently: "недавно"
        },
        shareCode: {
            shareAccess: "Поделиться Доступом",
            title: "Поделиться Доступом к Группе",
            description: "Поделитесь кодом группы с другими, чтобы позволить им присоединиться к вашей группе.",
            groupCode: "Код Группы",
            copied: "Скопировано в буфер обмена!",
            tip: "Совет:",
            tipText: "Поделитесь этим кодом с друзьями, чтобы они могли присоединиться и начать вместе делиться изображениями!"
        },
        joinGroup: {
            successTitle: "Вы успешно присоединились к группе!",
            successDescription: "Добро пожаловать в комнату группы.",
            failedTitle: "Не удалось присоединиться к группе",
            failedDescription: "Неверные учетные данные или группа не найдена.",
            errorTitle: "Ошибка",
            errorDescription: "Не удалось присоединиться к группе. Пожалуйста, попробуйте еще раз."
        },
        createGroup: {
            tryAgain: "Пожалуйста, попробуйте еще раз.",
            failedDescription: "Не удалось создать группу. Пожалуйста, попробуйте еще раз.",
            copiedDescription: "Группа {type} скопирована в буфер обмена."
        }
    }
}

export const hiGroup = {
    // मुख्य ग्रुप पेज
    main: {
        title: "निजी ग्रुप में छवियाँ साझा करें",
        subtitle: "कोड और पासवर्ड के साथ एक सुरक्षित निजी ग्रुप बनाएं, फिर अपने दोस्तों के साथ छवियाँ साझा करें।",
        welcome: ["स्वागत है,", "नाम बदलें"],
        loading: "लोड हो रहा है..."
    },
    
    // ग्रुप बनाने/जुड़ने के कार्ड
    cards: {
        create: {
            title: "ग्रुप बनाएं",
            description: "छवियाँ साझा करने के लिए एक नया सुरक्षित ग्रुप शुरू करें",
            button: "ग्रुप बनाएं"
        },
        join: {
            title: "ग्रुप में जुड़ें",
            description: "मौजूदा ग्रुप में शामिल होने के लिए कोड और पासवर्ड दर्ज करें",
            button: "ग्रुप में जुड़ें"
        }
    },
    
    // आपके ग्रुप अनुभाग
    groups: {
        title: "आपके ग्रुप",
        subtitle: "छवियाँ साझा करना जारी रखने के लिए किसी भी ग्रुप पर क्लिक करें",
        noGroups: "अभी तक कोई ग्रुप नहीं। शुरुआत के लिए अपना पहला ग्रुप बनाएं या जुड़ें।",
        groupRoom: "ग्रुप रूम",
        openChat: "चैट खोलें",
        remove: "ग्रुप हटाएं",
        removeConfirm: {
            title: "ग्रुप हटाएं",
            description: "क्या आप वाकई इस ग्रुप को अपनी सूची से हटाना चाहते हैं? आप ग्रुप कोड और पासवर्ड का उपयोग करके बाद में हमेशा फिर से जुड़ सकते हैं।",
            cancel: "रद्द करें",
            confirm: "हटाएं"
        },
        removed: {
            title: "ग्रुप हटा दिया गया",
            description: "ग्रुप आपकी सूची से हटा दिया गया है।"
        }
    },
    
    // ग्रुप हेडर
    header: {
        members: "सदस्य",
        images: "छवियाँ",
        upload: "अपलोड",
        search: "छवियाँ या उपयोगकर्ता खोजें...",
        groupDashboard: "ग्रुप डैशबोर्ड"
    },
    
    // ग्रुप डैशबोर्ड
    dashboard: {
        loadingGroup: "ग्रुप लोड हो रहा है...",
        invalidGroup: "अमान्य ग्रुप या पहुंच अस्वीकृत",
        failedToLoad: "ग्रुप लोड करने में असफल। होम पर रीडायरेक्ट हो रहा है...",
        noImages: "चैट में साझा की गई छवियाँ यहाँ दिखाई देंगी"
    },
    
    // गैलरी व्यू
    gallery: {
        searchPlaceholder: "छवियाँ या उपयोगकर्ता खोजें...",
        noImagesMatch: "आपकी खोज से मेल खाने वाली कोई छवि नहीं",
        viewModes: {
            grid: "ग्रिड व्यू",
            list: "सूची व्यू"
        }
    },
    
    // ग्रुप जानकारी साइडबार
    info: {
        title: "ग्रुप जानकारी",
        members: "सदस्य",
        groupCode: "ग्रुप कोड",
        noMembers: "कोई सदस्य नहीं मिला",
        joined: "शामिल हुआ"
    },
    
    // क्रियाएं
    actions: {
        create: "बनाएं",
        join: "जुड़ें",
        cancel: "रद्द करें",
        save: "सेव करें",
        update: "अपडेट करें",
        delete: "हटाएं",
        rename: "नाम बदलें",
        close: "बंद करें",
        back: "वापस",
        download: "डाउनलोड"
    },
    
    // फाइल ऑपरेशन
    file: {
        download: "डाउनलोड",
        view: "देखें",
        delete: "हटाएं",
        share: "साझा करें",
        size: "फाइल का आकार",
        type: "प्रकार",
        uploadedBy: "द्वारा अपलोड किया गया"
    },
    
    // स्थिति संदेश
    status: {
        uploading: "अपलोड हो रहा है...",
        updating: "अपडेट हो रहा है...",
        loading: "लोड हो रहा है...",
        success: "सफल",
        error: "त्रुटि"
    },
    
    // मोडल
    modals: {
        username: {
            title: "ग्रुप रूम में आपका स्वागत है",
            description: "चुनें कि आप कैसे शुरू करना चाहते हैं। यह ग्रुप रूम में आपकी पहचान होगी।",
            nameLabel: "आपका नाम",
            namePlaceholder: "अपना डिस्प्ले नाम दर्ज करें",
            continue: "जारी रखें",
            wait: "प्रतीक्षा करें...",
            tabs: {
                username: "उपयोगकर्ता",
                token: "टोकन",
                google: "Google",
            },
            tokenTab: {
                title: "टोकन से साइन इन करें",
                description: "अन्य डिवाइस पर अपने खाते से जनरेट किया गया एकल-उपयोग पेयरिंग टोकन दर्ज करें।",
                label: "पेयरिंग टोकन",
                placeholder: "अपना पेयरिंग टोकन पेस्ट करें",
                submit: "साइन इन",
                submitting: "सत्यापित हो रहा है...",
                error: "अमान्य या समाप्त टोकन।",
            },
            googleTab: {
                title: "Google से साइन इन करें",
                description: "सभी डिवाइसों पर अपने ग्रुप तक तुरंत पहुँचने के लिए अपना Google खाता उपयोग करें।",
                button: "Google से साइन इन करें",
                submitting: "पुनर्निर्देशित हो रहा है...",
            },
        },
        createGroup: {
            title: "नया ग्रुप बनाएं",
            titleSuccess: "ग्रुप सफलतापूर्वक बनाया गया!",
            description: "दोस्तों के साथ छवियाँ साझा करने के लिए एक सुरक्षित निजी ग्रुप बनाएं।",
            descriptionSuccess: "अन्य लोगों के साथ ये क्रेडेंशियल साझा करें ताकि वे आपके ग्रुप में शामिल हो सकें।",
            nameLabel: "ग्रुप का नाम",
            namePlaceholder: "ग्रुप का नाम दर्ज करें",
            passwordLabel: "पासवर्ड",
            passwordPlaceholder: "ग्रुप का पासवर्ड दर्ज करें",
            creating: "बना रहा है...",
            create: "ग्रुप बनाएं",
            successTitle: "ग्रुप सफलतापूर्वक बनाया गया!",
            successDescription: "दूसरों को शामिल होने देने के लिए कोड और पासवर्ड साझा करें।",
            groupCode: "ग्रुप कोड",
            password: "पासवर्ड",
            important: "महत्वपूर्ण:",
            shareNote: "ग्रुप में शामिल होने के लिए कोड और पासवर्ड दोनों की आवश्यकता है। सुनिश्चित करें कि आप दोनों को अपने दोस्तों के साथ साझा करें।",
            enterGroup: "ग्रुप में दाखिल हों",
            copied: "कॉपी किया गया!"
        },
        joinGroup: {
            title: "मौजूदा ग्रुप में शामिल हों",
            description: "{username} के रूप में जुड़ रहा है। ग्रुप में शामिल होने के लिए ग्रुप कोड और पासवर्ड दर्ज करें।",
            codeLabel: "ग्रुप कोड",
            codePlaceholder: "6-कैरेक्टर ग्रुप कोड दर्ज करें",
            passwordLabel: "पासवर्ड",
            passwordPlaceholder: "ग्रुप का पासवर्ड दर्ज करें",
            cancel: "रद्द करें",
            joining: "जुड़ रहा है...",
            join: "ग्रुप में जुड़ें"
        },
        upload: {
            title: "ग्रुप में छवि अपलोड करें",
            description: "ग्रुप के साथ साझा करने के लिए छवियाँ चुनें।",
            click: "एक छवि चुनने के लिए क्लिक करें",
            tap: "छवि चुनने के लिए टैप करें",
            format: "PNG, JPG, GIF 60MB तक",
            share: "{username} के रूप में साझा किया जाएगा",
            uploaded: "अपलोड किया गया",
            choose: "अलग चुनें",
            change: "छवि बदलें",
            uploading: "अपलोड हो रहा है",
            upload: "छवियाँ अपलोड करें",
            shareImg: "छवि साझा करें",
            sharee: "साझा करें",
        },
        groupList: {
            noShared: "अभी तक कोई छवि साझा नहीं की गई",
            noSharedDesc: "शुरुआत करने के लिए एक छवि अपलोड करें",
            image: "छवि",
            user: "उपयोगकर्ता",
            date: "तारीख",
            size: "आकार",
            actions: "क्रियाएं",
            shared: "साझा की गई छवियाँ",
            list: "सूची",
            grid: "ग्रिड",
        },
        image: {
            shared: "द्वारा साझा की गई",
            download: "डाउनलोड",
        },
        share: {
            title: "ग्रुप साझा करें",
            description: "दूसरों को शामिल होने देने के लिए इस ग्रुप कोड और पासवर्ड को साझा करें।",
            groupCode: "ग्रुप कोड",
            password: "पासवर्ड",
            copyCode: "कोड कॉपी करें",
            copyPassword: "पासवर्ड कॉपी करें",
            copied: "कॉपी किया गया!",
            shareInstructions: "इन विवरणों को दोस्तों को भेजें ताकि वे आपके ग्रुप में शामिल हो सकें।"
        }
    },

    // ग्रुप रूम के कंपोनेंट्स के लिए अतिरिक्त स्ट्रिंग्स
    extra: {
        groupsList: {
            codeCopied: "कोड कॉपी हो गया!",
            codeCopiedDesc: "ग्रुप कोड क्लिपबोर्ड पर कॉपी कर दिया गया है।",
            groupCode: "ग्रुप कोड"
        },
        groupUploader: {
            fileTooLarge: "फाइल बहुत बड़ी है",
            fileTooLargeDesc: "कृपया 60MB से कम आकार की छवि चुनें।",
            successTitle: "छवि सफलतापूर्वक अपलोड हो गई!",
            successDescription: "{name} को ग्रुप के साथ साझा कर दिया गया है।",
            failedTitle: "अपलोड विफल",
            failedDescription: "आपकी छवि अपलोड करने में त्रुटि हुई।"
        },
        imageUploader: {
            fileTooLarge: "फाइल बहुत बड़ी है",
            fileTooLargeDesc: "कृपया 60MB से कम आकार की छवि चुनें।",
            readyToSend: "भेजने के लिए तैयार",
            clickToSelect: "साझा करने के लिए छवि चुनने हेतु क्लिक करें",
            uploaded: "अपलोड किया गया",
            uploading: "अपलोड हो रहा है...",
            sendImage: "छवि भेजें",
            failedTitle: "अपलोड विफल",
            failedDescription: "आपकी छवि अपलोड करने में त्रुटि हुई।"
        },
        imageModal: {
            units: ["बाइट्स", "KB", "MB", "GB"],
            zeroBytes: "0 बाइट्स"
        },
        groupImageList: {
            bytes: " बाइट्स",
            you: "आप",
            image: "छवि"
        },
        groupHeader: {
            namePlaceholder: "ग्रुप का नाम दर्ज करें",
            leave: "छोड़ें"
        },
        groupStats: {
            namePlaceholder: "ग्रुप का नाम दर्ज करें",
            created: "बनाया गया",
            recently: "हाल ही में"
        },
        shareCode: {
            shareAccess: "एक्सेस साझा करें",
            title: "ग्रुप एक्सेस साझा करें",
            description: "दूसरों को आपके ग्रुप में शामिल होने देने के लिए ग्रुप कोड साझा करें।",
            groupCode: "ग्रुप कोड",
            copied: "क्लिपबोर्ड पर कॉपी हो गया!",
            tip: "सुझाव:",
            tipText: "दोस्तों के साथ यह कोड साझा करें ताकि वे शामिल हो सकें और साथ में छवियाँ साझा करना शुरू कर सकें!"
        },
        joinGroup: {
            successTitle: "ग्रुप में सफलतापूर्वक शामिल हो गए!",
            successDescription: "ग्रुप रूम में आपका स्वागत है।",
            failedTitle: "ग्रुप में शामिल होने में असफल",
            failedDescription: "अमान्य क्रेडेंशियल या ग्रुप नहीं मिला।",
            errorTitle: "त्रुटि",
            errorDescription: "ग्रुप में शामिल होने में असफल। कृपया पुनः प्रयास करें।"
        },
        createGroup: {
            tryAgain: "कृपया पुनः प्रयास करें।",
            failedDescription: "ग्रुप बनाने में असफल। कृपया पुनः प्रयास करें।",
            copiedDescription: "ग्रुप {type} क्लिपबोर्ड पर कॉपी कर दिया गया है।"
        }
    }
}

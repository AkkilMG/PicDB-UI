export const enGroup = {
    // Main group page
    main: {
        title: "Share Images in Private Groups",
        subtitle: "Create a secure private group with code and password, then share images with your friends.",
        welcome: "Welcome,",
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
        },
        authRequired: {
            title: "Sign in or continue as guest",
            description: "Group rooms need at least a guest login. Continue as a guest with just a PikDB username (50 MB shared), or sign in with a full account for unlimited sharing.",
            authButton: "Continue with Authentication",
            guestButton: "Continue with Guest",
            redirecting: "Redirecting...",
            close: "Go back"
        },
        completeProfile: {
            title: "Complete your profile",
            description: "Choose a username for Group Room. This is how others will see you.",
            nameLabel: "Username",
            namePlaceholder: "Enter your username",
            continue: "Continue",
            wait: "Please wait...",
        },
        groupBlocked: {
            title: "Group Access Restricted",
            description: "Your access to Group Room has been restricted due to a policy violation. If you believe this is a mistake, please contact our support team to appeal.",
            contactSupport: "Contact Support",
            goBack: "Go Back"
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
        welcome: "Bienvenido,",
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
        },
        authRequired: {
            title: "Inicia sesión o continúa como invitado",
            description: "Las salas de grupo requieren al menos un inicio de sesión de invitado. Continúa como invitado con solo un nombre de usuario de PikDB (50 MB compartidos) o inicia sesión con una cuenta completa para compartir sin límites.",
            authButton: "Continuar con Autenticación",
            guestButton: "Continuar como Invitado",
            redirecting: "Redirigiendo...",
            close: "Volver"
        },
        completeProfile: {
            title: "Completa tu perfil",
            description: "Elige un nombre de usuario para la Sala de Grupo. Así te verán los demás.",
            nameLabel: "Nombre de usuario",
            namePlaceholder: "Ingresa tu nombre de usuario",
            continue: "Continuar",
            wait: "Por favor espera...",
        },
        groupBlocked: {
            title: "Acceso al Grupo Restringido",
            description: "Tu acceso a la Sala de Grupo ha sido restringido debido a una violación de políticas. Si crees que esto es un error, contacta a nuestro equipo de soporte para apelar.",
            contactSupport: "Contactar Soporte",
            goBack: "Volver"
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
        welcome: "Добро пожаловать,",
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
        },
        authRequired: {
            title: "Войдите или продолжите как гость",
            description: "Для комнат группы нужен хотя бы гостевой вход. Продолжите как гость, указав только имя пользователя PikDB (50 МБ общего доступа), или войдите в полную учётную запись для безлимитного обмена.",
            authButton: "Продолжить с Аутентификацией",
            guestButton: "Продолжить как Гость",
            redirecting: "Перенаправление...",
            close: "Назад"
        },
        completeProfile: {
            title: "Завершите ваш профиль",
            description: "Выберите имя пользователя для Комнаты группы. Так вас будут видеть другие.",
            nameLabel: "Имя пользователя",
            namePlaceholder: "Введите ваше имя пользователя",
            continue: "Продолжить",
            wait: "Пожалуйста подождите...",
        },
        groupBlocked: {
            title: "Доступ к группе ограничен",
            description: "Ваш доступ к Комнате группы ограничен из-за нарушения правил. Если вы считаете это ошибкой, обратитесь в службу поддержки для обжалования.",
            contactSupport: "Связаться с поддержкой",
            goBack: "Назад"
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
        welcome: "स्वागत है,",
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
        },
        authRequired: {
            title: "साइन इन करें या अतिथि के रूप में जारी रखें",
            description: "ग्रुप रूम के लिए कम से कम एक अतिथि लॉगिन आवश्यक है। केवल एक PikDB उपयोगकर्ता नाम के साथ अतिथि के रूप में जारी रखें (50 MB साझा), या असीमित साझाकरण के लिए पूर्ण खाते से साइन इन करें।",
            authButton: "प्रमाणीकरण के साथ जारी रखें",
            guestButton: "अतिथि के रूप में जारी रखें",
            redirecting: "रीडायरेक्ट हो रहा है...",
            close: "वापस जाएं"
        },
        completeProfile: {
            title: "अपना प्रोफ़ाइल पूरा करें",
            description: "ग्रुप रूम के लिए एक उपयोगकर्ता नाम चुनें। दूसरे आपको इसी नाम से देखेंगे।",
            nameLabel: "उपयोगकर्ता नाम",
            namePlaceholder: "अपना उपयोगकर्ता नाम दर्ज करें",
            continue: "जारी रखें",
            wait: "कृपया प्रतीक्षा करें...",
        },
        groupBlocked: {
            title: "ग्रुप एक्सेस प्रतिबंधित",
            description: "नीति उल्लंघन के कारण ग्रुप रूम तक आपकी पहुंच प्रतिबंधित कर दी गई है। यदि आपको लगता है कि यह गलत है, अपील करने के लिए हमारी सहायता टीम से संपर्क करें।",
            contactSupport: "सहायता से संपर्क करें",
            goBack: "वापस जाएं"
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

export const jaGroup = {
    // メイングループページ
    main: {
        title: "プライベートグループで画像を共有",
        subtitle: "コードとパスワードで安全なプライベートグループを作成し、友達と画像を共有しましょう。",
        welcome: "ようこそ、",
        loading: "読み込み中..."
    },

    // グループ作成/参加カード
    cards: {
        create: {
            title: "グループを作成",
            description: "画像共有用の新しい安全なグループを開始",
            button: "グループを作成"
        },
        join: {
            title: "グループに参加",
            description: "既存のグループに参加するにはコードとパスワードを入力",
            button: "グループに参加"
        }
    },

    // あなたのグループセクション
    groups: {
        title: "あなたのグループ",
        subtitle: "グループをクリックして画像の共有を続ける",
        noGroups: "まだグループがありません。最初のグループを作成または参加してください。",
        groupRoom: "グループルーム",
        openChat: "チャットを開く",
        remove: "グループを削除",
        removeConfirm: {
            title: "グループを削除",
            description: "このグループをリストから削除しますか？グループコードとパスワードを使って後から再参加できます。",
            cancel: "キャンセル",
            confirm: "削除"
        },
        removed: {
            title: "グループが削除されました",
            description: "グループがリストから削除されました。"
        }
    },

    // グループヘッダー
    header: {
        members: "メンバー",
        images: "画像",
        upload: "アップロード",
        search: "画像またはユーザーを検索...",
        groupDashboard: "グループダッシュボード"
    },

    // グループダッシュボード
    dashboard: {
        loadingGroup: "グループを読み込み中...",
        invalidGroup: "無効なグループまたはアクセスが拒否されました",
        failedToLoad: "グループの読み込みに失敗しました。ホームにリダイレクト中...",
        noImages: "チャットで共有された画像がここに表示されます"
    },

    // ギャラリービュー
    gallery: {
        searchPlaceholder: "画像またはユーザーを検索...",
        noImagesMatch: "検索に一致する画像がありません",
        viewModes: {
            grid: "グリッド表示",
            list: "リスト表示"
        }
    },

    // グループ情報サイドバー
    info: {
        title: "グループ情報",
        members: "メンバー",
        groupCode: "グループコード",
        noMembers: "メンバーが見つかりません",
        joined: "参加済み"
    },

    // アクション
    actions: {
        create: "作成",
        join: "参加",
        cancel: "キャンセル",
        save: "保存",
        update: "更新",
        delete: "削除",
        rename: "名前を変更",
        close: "閉じる",
        back: "戻る",
        download: "ダウンロード"
    },

    // ファイル操作
    file: {
        download: "ダウンロード",
        view: "表示",
        delete: "削除",
        share: "共有",
        size: "ファイルサイズ",
        type: "タイプ",
        uploadedBy: "アップロード者"
    },

    // ステータスメッセージ
    status: {
        uploading: "アップロード中...",
        updating: "更新中...",
        loading: "読み込み中...",
        success: "成功",
        error: "エラー"
    },

    // モーダル
    modals: {
        createGroup: {
            title: "新しいグループを作成",
            titleSuccess: "グループが正常に作成されました！",
            description: "友達と画像を共有するための安全なプライベートグループを作成します。",
            descriptionSuccess: "他の人が参加できるように、この認証情報を共有してください。",
            nameLabel: "グループ名",
            namePlaceholder: "グループ名を入力",
            passwordLabel: "パスワード",
            passwordPlaceholder: "グループのパスワードを入力",
            creating: "作成中...",
            create: "グループを作成",
            successTitle: "グループが正常に作成されました！",
            successDescription: "コードとパスワードを共有して、他の人を参加させましょう。",
            groupCode: "グループコード",
            password: "パスワード",
            important: "重要：",
            shareNote: "グループへの参加にはコードとパスワードの両方が必要です。友達に両方を共有してください。",
            enterGroup: "グループに入る",
            copied: "コピーしました！"
        },
        joinGroup: {
            title: "既存のグループに参加",
            description: "{username}として参加中。グループコードとパスワードを入力してください。",
            codeLabel: "グループコード",
            codePlaceholder: "6文字のグループコードを入力",
            passwordLabel: "パスワード",
            passwordPlaceholder: "グループのパスワードを入力",
            cancel: "キャンセル",
            joining: "参加中...",
            join: "グループに参加"
        },
        upload: {
            title: "グループに画像をアップロード",
            description: "グループと共有する画像を選択してください。",
            click: "クリックして画像を選択",
            tap: "タップして画像を選択",
            format: "PNG、JPG、GIF 60MBまで",
            share: "{username}として共有されます",
            uploaded: "アップロード済み",
            choose: "別のものを選択",
            change: "画像を変更",
            uploading: "アップロード中",
            upload: "画像をアップロード",
            shareImg: "画像を共有",
            sharee: "共有",
        },
        groupList: {
            noShared: "まだ画像が共有されていません",
            noSharedDesc: "画像をアップロードして始めましょう",
            image: "画像",
            user: "ユーザー",
            date: "日付",
            size: "サイズ",
            actions: "アクション",
            shared: "共有された画像",
            list: "リスト",
            grid: "グリッド",
        },
        image: {
            shared: "共有者",
            download: "ダウンロード",
        },
        share: {
            title: "グループを共有",
            description: "他の人が参加できるように、このグループコードとパスワードを共有してください。",
            groupCode: "グループコード",
            password: "パスワード",
            copyCode: "コードをコピー",
            copyPassword: "パスワードをコピー",
            copied: "コピーしました！",
            shareInstructions: "友達にこの詳細を送信して、グループに参加してもらいましょう。"
        },
        authRequired: {
            title: "サインインまたはゲストとして続行",
            description: "グループルームには少なくともゲストログインが必要です。PikDBユーザー名だけでゲストとして続行（50 MB共有）するか、無制限の共有のためにフルアカウントでサインインしてください。",
            authButton: "認証で続行",
            guestButton: "ゲストとして続行",
            redirecting: "リダイレクト中...",
            close: "戻る"
        },
        completeProfile: {
            title: "プロフィールを完成させる",
            description: "グループルームのユーザー名を選択してください。これが他の人に表示されます。",
            nameLabel: "ユーザー名",
            namePlaceholder: "ユーザー名を入力",
            continue: "続行",
            wait: "お待ちください...",
        },
        groupBlocked: {
            title: "グループアクセスが制限されています",
            description: "ポリシー違反のため、グループルームへのアクセスが制限されました。これが間違いだと思う場合は、サポートチームに連絡して異議を申し立ててください。",
            contactSupport: "サポートに連絡",
            goBack: "戻る"
        }
    },

    // グルー proomコンポーネントの追加文字列
    extra: {
        groupsList: {
            codeCopied: "コードがコピーされました！",
            codeCopiedDesc: "グループコードがクリップボードにコピーされました。",
            groupCode: "グループコード"
        },
        groupUploader: {
            fileTooLarge: "ファイルが大きすぎます",
            fileTooLargeDesc: "60MB未満の画像を選択してください。",
            successTitle: "画像が正常にアップロードされました！",
            successDescription: "{name}がグループと共有されました。",
            failedTitle: "アップロードに失敗しました",
            failedDescription: "画像のアップロード中にエラーが発生しました。"
        },
        imageUploader: {
            fileTooLarge: "ファイルが大きすぎます",
            fileTooLargeDesc: "60MB未満の画像を選択してください。",
            readyToSend: "送信準備完了",
            clickToSelect: "共有する画像を選択するにはクリック",
            uploaded: "アップロード済み",
            uploading: "アップロード中...",
            sendImage: "画像を送信",
            failedTitle: "アップロードに失敗しました",
            failedDescription: "画像のアップロード中にエラーが発生しました。"
        },
        imageModal: {
            units: ["バイト", "KB", "MB", "GB"],
            zeroBytes: "0 バイト"
        },
        groupImageList: {
            bytes: " バイト",
            you: "あなた",
            image: "画像"
        },
        groupHeader: {
            namePlaceholder: "グループ名を入力",
            leave: "退出"
        },
        groupStats: {
            namePlaceholder: "グループ名を入力",
            created: "作成日",
            recently: "最近"
        },
        shareCode: {
            shareAccess: "アクセスを共有",
            title: "グループアクセスを共有",
            description: "グループコードを共有して、他の人を参加させましょう。",
            groupCode: "グループコード",
            copied: "クリップボードにコピーしました！",
            tip: "ヒント：",
            tipText: "このコードを友達と共有して、一緒に画像の共有を始めましょう！"
        },
        joinGroup: {
            successTitle: "グループに正常に参加しました！",
            successDescription: "グループルームへようこそ。",
            failedTitle: "グループへの参加に失敗しました",
            failedDescription: "無効な認証情報またはグループが見つかりません。",
            errorTitle: "エラー",
            errorDescription: "グループへの参加に失敗しました。もう一度お試しください。"
        },
        createGroup: {
            tryAgain: "もう一度お試しください。",
            failedDescription: "グループの作成に失敗しました。もう一度お試しください。",
            copiedDescription: "グループ{type}がクリップボードにコピーされました。"
        }
    }
}

export const ptGroup = {
    // Página principal do grupo
    main: {
        title: "Compartilhar Imagens em Grupos Privados",
        subtitle: "Crie um grupo privado seguro com código e senha, e compartilhe imagens com seus amigos.",
        welcome: "Bem-vindo,",
        loading: "Carregando..."
    },

    // Cartões de criação/adesão a grupos
    cards: {
        create: {
            title: "Criar um Grupo",
            description: "Inicie um novo grupo seguro para compartilhar imagens",
            button: "Criar Grupo"
        },
        join: {
            title: "Entrar em um Grupo",
            description: "Insira o código e a senha para entrar em um grupo existente",
            button: "Entrar no Grupo"
        }
    },

    // Seção seus grupos
    groups: {
        title: "Seus Grupos",
        subtitle: "Clique em qualquer grupo para continuar compartilhando imagens",
        noGroups: "Nenhum grupo ainda. Crie ou entre no seu primeiro grupo para começar.",
        groupRoom: "Sala do Grupo",
        openChat: "Abrir Chat",
        remove: "Remover Grupo",
        removeConfirm: {
            title: "Remover Grupo",
            description: "Tem certeza de que deseja remover este grupo da sua lista? Você sempre pode entrar novamente usando o código e a senha do grupo.",
            cancel: "Cancelar",
            confirm: "Remover"
        },
        removed: {
            title: "Grupo removido",
            description: "O grupo foi removido da sua lista."
        }
    },

    // Cabeçalho do grupo
    header: {
        members: "membros",
        images: "imagens",
        upload: "Enviar",
        search: "Pesquisar imagens ou usuários...",
        groupDashboard: "Painel do Grupo"
    },

    // Painel do grupo
    dashboard: {
        loadingGroup: "Carregando grupo...",
        invalidGroup: "Grupo inválido ou acesso negado",
        failedToLoad: "Falha ao carregar grupo. Redirecionando para o início...",
        noImages: "As imagens compartilhadas no chat aparecerão aqui"
    },

    // Visualização da galeria
    gallery: {
        searchPlaceholder: "Pesquisar imagens ou usuários...",
        noImagesMatch: "Nenhuma imagem corresponde à sua pesquisa",
        viewModes: {
            grid: "Visualização em Grade",
            list: "Visualização em Lista"
        }
    },

    // Barra lateral de informações do grupo
    info: {
        title: "Informações do Grupo",
        members: "Membros",
        groupCode: "Código do Grupo",
        noMembers: "Nenhum membro encontrado",
        joined: "Entrou"
    },

    // Ações
    actions: {
        create: "Criar",
        join: "Entrar",
        cancel: "Cancelar",
        save: "Salvar",
        update: "Atualizar",
        delete: "Excluir",
        rename: "Renomear",
        close: "Fechar",
        back: "Voltar",
        download: "Baixar"
    },

    // Operações de arquivo
    file: {
        download: "Baixar",
        view: "Visualizar",
        delete: "Excluir",
        share: "Compartilhar",
        size: "Tamanho do arquivo",
        type: "Tipo",
        uploadedBy: "Enviado por"
    },

    // Mensagens de status
    status: {
        uploading: "Enviando...",
        updating: "Atualizando...",
        loading: "Carregando...",
        success: "Sucesso",
        error: "Erro"
    },

    // Modais
    modals: {
        createGroup: {
            title: "Criar Novo Grupo",
            titleSuccess: "Grupo Criado com Sucesso!",
            description: "Crie um grupo privado seguro para compartilhar imagens com amigos.",
            descriptionSuccess: "Compartilhe estas credenciais com outros para que possam entrar no seu grupo.",
            nameLabel: "Nome do Grupo",
            namePlaceholder: "Digite o nome do grupo",
            passwordLabel: "Senha",
            passwordPlaceholder: "Digite a senha do grupo",
            creating: "Criando...",
            create: "Criar Grupo",
            successTitle: "Grupo criado com sucesso!",
            successDescription: "Compartilhe o código e a senha com outros para que possam entrar.",
            groupCode: "Código do Grupo",
            password: "Senha",
            important: "Importante:",
            shareNote: "Tanto o código quanto a senha são necessários para entrar no grupo. Certifique-se de compartilhar ambos com seus amigos.",
            enterGroup: "Entrar no Grupo",
            copied: "copiado!"
        },
        joinGroup: {
            title: "Entrar em um Grupo Existente",
            description: "Entrando como {username}. Digite o código e a senha do grupo para entrar.",
            codeLabel: "Código do Grupo",
            codePlaceholder: "Digite o código de 6 caracteres do grupo",
            passwordLabel: "Senha",
            passwordPlaceholder: "Digite a senha do grupo",
            cancel: "Cancelar",
            joining: "Entrando...",
            join: "Entrar no Grupo"
        },
        upload: {
            title: "Enviar Imagem para o Grupo",
            description: "Selecione imagens para compartilhar com o grupo.",
            click: "Clique para selecionar uma imagem",
            tap: "Toque para selecionar imagem",
            format: "PNG, JPG, GIF até 60MB",
            share: "Será compartilhado como {username}",
            uploaded: "enviado",
            choose: "Escolher Outro",
            change: "Alterar Imagem",
            uploading: "Enviando",
            upload: "Enviar Imagens",
            shareImg: "Compartilhar Imagem",
            sharee: "Compartilhar",
        },
        groupList: {
            noShared: "Nenhuma imagem compartilhada ainda",
            noSharedDesc: "Envie uma imagem para começar",
            image: "Imagem",
            user: "Usuário",
            date: "Data",
            size: "Tamanho",
            actions: "Ações",
            shared: "Imagens Compartilhadas",
            list: "Lista",
            grid: "Grade",
        },
        image: {
            shared: "Compartilhado por",
            download: "Baixar",
        },
        share: {
            title: "Compartilhar Grupo",
            description: "Compartilhe este código e senha do grupo com outros para que possam entrar.",
            groupCode: "Código do Grupo",
            password: "Senha",
            copyCode: "Copiar Código",
            copyPassword: "Copiar Senha",
            copied: "Copiado!",
            shareInstructions: "Envie estes detalhes para amigos para que possam entrar no seu grupo."
        },
        authRequired: {
            title: "Entre ou continue como convidado",
            description: "As salas de grupo precisam de pelo menos um login de convidado. Continue como convidado com apenas um nome de usuário PikDB (50 MB compartilhados) ou entre com uma conta completa para compartilhamento ilimitado.",
            authButton: "Continuar com Autenticação",
            guestButton: "Continuar como Convidado",
            redirecting: "Redirecionando...",
            close: "Voltar"
        },
        completeProfile: {
            title: "Complete seu perfil",
            description: "Escolha um nome de usuário para a Sala do Grupo. É assim que os outros verão você.",
            nameLabel: "Nome de usuário",
            namePlaceholder: "Digite seu nome de usuário",
            continue: "Continuar",
            wait: "Por favor, aguarde...",
        },
        groupBlocked: {
            title: "Acesso ao Grupo Restrito",
            description: "Seu acesso à Sala do Grupo foi restrito devido a uma violação de política. Se você acredita que isso é um erro, entre em contato com nossa equipe de suporte para apelar.",
            contactSupport: "Contatar Suporte",
            goBack: "Voltar"
        }
    },

    // Strings extras para componentes da sala de grupo
    extra: {
        groupsList: {
            codeCopied: "Código copiado!",
            codeCopiedDesc: "O código do grupo foi copiado para a área de transferência.",
            groupCode: "Código do Grupo"
        },
        groupUploader: {
            fileTooLarge: "Arquivo muito grande",
            fileTooLargeDesc: "Por favor, selecione uma imagem com menos de 60MB.",
            successTitle: "Imagem enviada com sucesso!",
            successDescription: "{name} foi compartilhado com o grupo.",
            failedTitle: "Falha no envio",
            failedDescription: "Ocorreu um erro ao enviar sua imagem."
        },
        imageUploader: {
            fileTooLarge: "Arquivo muito grande",
            fileTooLargeDesc: "Por favor, selecione uma imagem com menos de 60MB.",
            readyToSend: "Pronto para enviar",
            clickToSelect: "Clique para selecionar uma imagem para compartilhar",
            uploaded: "enviado",
            uploading: "Enviando...",
            sendImage: "Enviar Imagem",
            failedTitle: "Falha no envio",
            failedDescription: "Ocorreu um erro ao enviar sua imagem."
        },
        imageModal: {
            units: ["Bytes", "KB", "MB", "GB"],
            zeroBytes: "0 Bytes"
        },
        groupImageList: {
            bytes: " bytes",
            you: "Você",
            image: "Imagem"
        },
        groupHeader: {
            namePlaceholder: "Digite o nome do grupo",
            leave: "Sair"
        },
        groupStats: {
            namePlaceholder: "Digite o nome do grupo",
            created: "Criado",
            recently: "recentemente"
        },
        shareCode: {
            shareAccess: "Compartilhar Acesso",
            title: "Compartilhar Acesso ao Grupo",
            description: "Compartilhe o código do grupo com outros para permitir que entrem no seu grupo.",
            groupCode: "Código do Grupo",
            copied: "Copiado para a área de transferência!",
            tip: "Dica:",
            tipText: "Compartilhe este código com amigos para que possam entrar e começar a compartilhar imagens juntos!"
        },
        joinGroup: {
            successTitle: "Entrou no grupo com sucesso!",
            successDescription: "Bem-vindo à sala do grupo.",
            failedTitle: "Falha ao entrar no grupo",
            failedDescription: "Credenciais inválidas ou grupo não encontrado.",
            errorTitle: "Erro",
            errorDescription: "Falha ao entrar no grupo. Por favor, tente novamente."
        },
        createGroup: {
            tryAgain: "Por favor, tente novamente.",
            failedDescription: "Falha ao criar o grupo. Por favor, tente novamente.",
            copiedDescription: "O grupo {type} foi copiado para a área de transferência."
        }
    }
}

export const zhGroup = {
    // 主群组页面
    main: {
        title: "在私密群组中分享图片",
        subtitle: "使用代码和密码创建一个安全的私密群组，然后与朋友分享图片。",
        welcome: "欢迎，",
        loading: "加载中..."
    },

    // 创建/加入群组卡片
    cards: {
        create: {
            title: "创建群组",
            description: "创建一个新的安全群组来分享图片",
            button: "创建群组"
        },
        join: {
            title: "加入群组",
            description: "输入代码和密码加入现有群组",
            button: "加入群组"
        }
    },

    // 你的群组部分
    groups: {
        title: "你的群组",
        subtitle: "点击任意群组继续分享图片",
        noGroups: "还没有群组。创建或加入你的第一个群组开始吧。",
        groupRoom: "群组房间",
        openChat: "打开聊天",
        remove: "移除群组",
        removeConfirm: {
            title: "移除群组",
            description: "确定要从列表中移除此群组吗？你可以随时使用群组代码和密码重新加入。",
            cancel: "取消",
            confirm: "移除"
        },
        removed: {
            title: "群组已移除",
            description: "群组已从你的列表中移除。"
        }
    },

    // 群组头部
    header: {
        members: "成员",
        images: "图片",
        upload: "上传",
        search: "搜索图片或用户...",
        groupDashboard: "群组面板"
    },

    // 群组面板
    dashboard: {
        loadingGroup: "正在加载群组...",
        invalidGroup: "无效群组或访问被拒绝",
        failedToLoad: "加载群组失败。正在重定向到首页...",
        noImages: "在聊天中分享的图片将显示在这里"
    },

    // 画廊视图
    gallery: {
        searchPlaceholder: "搜索图片或用户...",
        noImagesMatch: "没有匹配你搜索的图片",
        viewModes: {
            grid: "网格视图",
            list: "列表视图"
        }
    },

    // 群组信息侧边栏
    info: {
        title: "群组信息",
        members: "成员",
        groupCode: "群组代码",
        noMembers: "未找到成员",
        joined: "已加入"
    },

    // 操作
    actions: {
        create: "创建",
        join: "加入",
        cancel: "取消",
        save: "保存",
        update: "更新",
        delete: "删除",
        rename: "重命名",
        close: "关闭",
        back: "返回",
        download: "下载"
    },

    // 文件操作
    file: {
        download: "下载",
        view: "查看",
        delete: "删除",
        share: "分享",
        size: "文件大小",
        type: "类型",
        uploadedBy: "上传者"
    },

    // 状态消息
    status: {
        uploading: "上传中...",
        updating: "更新中...",
        loading: "加载中...",
        success: "成功",
        error: "错误"
    },

    // 弹窗
    modals: {
        createGroup: {
            title: "创建新群组",
            titleSuccess: "群组创建成功！",
            description: "创建一个安全的私密群组来与朋友分享图片。",
            descriptionSuccess: "将这些凭据分享给其他人，以便他们可以加入你的群组。",
            nameLabel: "群组名称",
            namePlaceholder: "输入群组名称",
            passwordLabel: "密码",
            passwordPlaceholder: "输入群组密码",
            creating: "创建中...",
            create: "创建群组",
            successTitle: "群组创建成功！",
            successDescription: "分享代码和密码让其他人加入。",
            groupCode: "群组代码",
            password: "密码",
            important: "重要：",
            shareNote: "加入群组需要代码和密码。请确保将两者都分享给你的朋友。",
            enterGroup: "进入群组",
            copied: "已复制！"
        },
        joinGroup: {
            title: "加入现有群组",
            description: "以 {username} 身份加入。输入群组代码和密码加入。",
            codeLabel: "群组代码",
            codePlaceholder: "输入6位群组代码",
            passwordLabel: "密码",
            passwordPlaceholder: "输入群组密码",
            cancel: "取消",
            joining: "加入中...",
            join: "加入群组"
        },
        upload: {
            title: "上传图片到群组",
            description: "选择要与群组分享的图片。",
            click: "点击选择图片",
            tap: "点击选择图片",
            format: "PNG、JPG、GIF 最大60MB",
            share: "将以 {username} 身份分享",
            uploaded: "已上传",
            choose: "选择其他",
            change: "更换图片",
            uploading: "上传中",
            upload: "上传图片",
            shareImg: "分享图片",
            sharee: "分享",
        },
        groupList: {
            noShared: "还没有分享的图片",
            noSharedDesc: "上传一张图片开始吧",
            image: "图片",
            user: "用户",
            date: "日期",
            size: "大小",
            actions: "操作",
            shared: "已分享的图片",
            list: "列表",
            grid: "网格",
        },
        image: {
            shared: "分享者",
            download: "下载",
        },
        share: {
            title: "分享群组",
            description: "分享此群组代码和密码让其他人加入。",
            groupCode: "群组代码",
            password: "密码",
            copyCode: "复制代码",
            copyPassword: "复制密码",
            copied: "已复制！",
            shareInstructions: "将这些信息发送给朋友，让他们加入你的群组。"
        },
        authRequired: {
            title: "登录或以访客身份继续",
            description: "群组房间至少需要访客登录。仅使用PikDB用户名以访客身份继续（50MB共享），或使用完整帐户登录以无限分享。",
            authButton: "通过认证继续",
            guestButton: "以访客身份继续",
            redirecting: "重定向中...",
            close: "返回"
        },
        completeProfile: {
            title: "完善你的资料",
            description: "为群组房间选择一个用户名。这是其他人看到你的方式。",
            nameLabel: "用户名",
            namePlaceholder: "输入你的用户名",
            continue: "继续",
            wait: "请稍候...",
        },
        groupBlocked: {
            title: "群组访问受限",
            description: "由于违反政策，你的群组房间访问已被限制。如果你认为这是错误的，请联系我们的支持团队进行申诉。",
            contactSupport: "联系支持",
            goBack: "返回"
        }
    },

    // 群组房间组件的额外字符串
    extra: {
        groupsList: {
            codeCopied: "代码已复制！",
            codeCopiedDesc: "群组代码已复制到剪贴板。",
            groupCode: "群组代码"
        },
        groupUploader: {
            fileTooLarge: "文件太大",
            fileTooLargeDesc: "请选择小于60MB的图片。",
            successTitle: "图片上传成功！",
            successDescription: "{name} 已与群组分享。",
            failedTitle: "上传失败",
            failedDescription: "上传图片时出错。"
        },
        imageUploader: {
            fileTooLarge: "文件太大",
            fileTooLargeDesc: "请选择小于60MB的图片。",
            readyToSend: "准备发送",
            clickToSelect: "点击选择要分享的图片",
            uploaded: "已上传",
            uploading: "上传中...",
            sendImage: "发送图片",
            failedTitle: "上传失败",
            failedDescription: "上传图片时出错。"
        },
        imageModal: {
            units: ["字节", "KB", "MB", "GB"],
            zeroBytes: "0 字节"
        },
        groupImageList: {
            bytes: " 字节",
            you: "你",
            image: "图片"
        },
        groupHeader: {
            namePlaceholder: "输入群组名称",
            leave: "退出"
        },
        groupStats: {
            namePlaceholder: "输入群组名称",
            created: "已创建",
            recently: "最近"
        },
        shareCode: {
            shareAccess: "分享访问权限",
            title: "分享群组访问权限",
            description: "分享群组代码让其他人加入你的群组。",
            groupCode: "群组代码",
            copied: "已复制到剪贴板！",
            tip: "提示：",
            tipText: "将此代码分享给朋友，让他们加入并一起开始分享图片！"
        },
        joinGroup: {
            successTitle: "成功加入群组！",
            successDescription: "欢迎来到群组房间。",
            failedTitle: "加入群组失败",
            failedDescription: "凭据无效或未找到群组。",
            errorTitle: "错误",
            errorDescription: "加入群组失败。请重试。"
        },
        createGroup: {
            tryAgain: "请重试。",
            failedDescription: "创建群组失败。请重试。",
            copiedDescription: "群组{type}已复制到剪贴板。"
        }
    }
}

export const arGroup = {
    // صفحة المجموعة الرئيسية
    main: {
        title: "شارك الصور في مجموعات خاصة",
        subtitle: "أنشئ مجموعة خاصة آمنة بالرمز وكلمة المرور، ثم شارك الصور مع أصدقائك.",
        welcome: "مرحباً،",
        loading: "جارٍ التحميل..."
    },

    // بطاقات إنشاء/الانضمام للمجموعات
    cards: {
        create: {
            title: "إنشاء مجموعة",
            description: "ابدأ مجموعة آمنة جديدة لمشاركة الصور",
            button: "إنشاء مجموعة"
        },
        join: {
            title: "الانضمام إلى مجموعة",
            description: "أدخل الرمز وكلمة المرور للانضمام إلى مجموعة موجودة",
            button: "الانضمام للمجموعة"
        }
    },

    // قسم مجموعاتك
    groups: {
        title: "مجموعاتك",
        subtitle: "انقر على أي مجموعة لمواصلة مشاركة الصور",
        noGroups: "لا توجد مجموعات بعد. أنشئ أو انضم إلى أول مجموعة للبدء.",
        groupRoom: "غرفة المجموعة",
        openChat: "فتح المحادثة",
        remove: "إزالة المجموعة",
        removeConfirm: {
            title: "إزالة المجموعة",
            description: "هل أنت متأكد من رغبتك في إزالة هذه المجموعة من قائمتك؟ يمكنك دائماً إعادة الانضمام لاحقاً باستخدام رمز المجموعة وكلمة المرور.",
            cancel: "إلغاء",
            confirm: "إزالة"
        },
        removed: {
            title: "تمت إزالة المجموعة",
            description: "تمت إزالة المجموعة من قائمتك."
        }
    },

    // رأس المجموعة
    header: {
        members: "أعضاء",
        images: "صور",
        upload: "رفع",
        search: "البحث عن صور أو مستخدمين...",
        groupDashboard: "لوحة المجموعة"
    },

    // لوحة المجموعة
    dashboard: {
        loadingGroup: "جارٍ تحميل المجموعة...",
        invalidGroup: "مجموعة غير صالحة أو تم رفض الوصول",
        failedToLoad: "فشل تحميل المجموعة. جارٍ إعادة التوجيه للصفحة الرئيسية...",
        noImages: "ستظهر الصور المشتركة في المحادثة هنا"
    },

    // عرض المعرض
    gallery: {
        searchPlaceholder: "البحث عن صور أو مستخدمين...",
        noImagesMatch: "لا توجد صور تطابق بحثك",
        viewModes: {
            grid: "عرض شبكي",
            list: "عرض قائمة"
        }
    },

    // الشريط الجانبي لمعلومات المجموعة
    info: {
        title: "معلومات المجموعة",
        members: "الأعضاء",
        groupCode: "رمز المجموعة",
        noMembers: "لم يتم العثور على أعضاء",
        joined: "انضم"
    },

    // الإجراءات
    actions: {
        create: "إنشاء",
        join: "انضمام",
        cancel: "إلغاء",
        save: "حفظ",
        update: "تحديث",
        delete: "حذف",
        rename: "إعادة تسمية",
        close: "إغلاق",
        back: "رجوع",
        download: "تنزيل"
    },

    // عمليات الملفات
    file: {
        download: "تنزيل",
        view: "عرض",
        delete: "حذف",
        share: "مشاركة",
        size: "حجم الملف",
        type: "النوع",
        uploadedBy: "تم الرفع بواسطة"
    },

    // رسائل الحالة
    status: {
        uploading: "جارٍ الرفع...",
        updating: "جارٍ التحديث...",
        loading: "جارٍ التحميل...",
        success: "نجاح",
        error: "خطأ"
    },

    // النوافذ المنبثقة
    modals: {
        createGroup: {
            title: "إنشاء مجموعة جديدة",
            titleSuccess: "تم إنشاء المجموعة بنجاح!",
            description: "أنشئ مجموعة خاصة آمنة لمشاركة الصور مع الأصدقاء.",
            descriptionSuccess: "شارك بيانات الاعتماد هذه مع الآخرين ليتمكنوا من الانضمام إلى مجموعتك.",
            nameLabel: "اسم المجموعة",
            namePlaceholder: "أدخل اسم المجموعة",
            passwordLabel: "كلمة المرور",
            passwordPlaceholder: "أدخل كلمة مرور المجموعة",
            creating: "جارٍ الإنشاء...",
            create: "إنشاء المجموعة",
            successTitle: "تم إنشاء المجموعة بنجاح!",
            successDescription: "شارك الرمز وكلمة المرور مع الآخرين للسماح لهم بالانضمام.",
            groupCode: "رمز المجموعة",
            password: "كلمة المرور",
            important: "مهم:",
            shareNote: "يلزم كل من الرمز وكلمة المرور للانضمام إلى المجموعة. تأكد من مشاركة كليهما مع أصدقائك.",
            enterGroup: "دخول المجموعة",
            copied: "تم النسخ!"
        },
        joinGroup: {
            title: "الانضمام إلى مجموعة موجودة",
            description: "الانضمام بصفتك {username}. أدخل رمز المجموعة وكلمة المرور للانضمام.",
            codeLabel: "رمز المجموعة",
            codePlaceholder: "أدخل رمز المجموعة المكون من 6 أحرف",
            passwordLabel: "كلمة المرور",
            passwordPlaceholder: "أدخل كلمة مرور المجموعة",
            cancel: "إلغاء",
            joining: "جارٍ الانضمام...",
            join: "الانضمام للمجموعة"
        },
        upload: {
            title: "رفع صورة إلى المجموعة",
            description: "اختر صوراً لمشاركتها مع المجموعة.",
            click: "انقر لاختيار صورة",
            tap: "اضغط لاختيار صورة",
            format: "PNG، JPG، GIF حتى 60 ميجابايت",
            share: "سيتم المشاركة بصفتك {username}",
            uploaded: "تم الرفع",
            choose: "اختيار صورة أخرى",
            change: "تغيير الصورة",
            uploading: "جارٍ الرفع",
            upload: "رفع الصور",
            shareImg: "مشاركة الصورة",
            sharee: "مشاركة",
        },
        groupList: {
            noShared: "لم تتم مشاركة أي صور بعد",
            noSharedDesc: "ارفع صورة للبدء",
            image: "صورة",
            user: "مستخدم",
            date: "التاريخ",
            size: "الحجم",
            actions: "الإجراءات",
            shared: "الصور المشتركة",
            list: "قائمة",
            grid: "شبكة",
        },
        image: {
            shared: "تمت المشاركة بواسطة",
            download: "تنزيل",
        },
        share: {
            title: "مشاركة المجموعة",
            description: "شارك رمز المجموعة وكلمة المرور مع الآخرين للسماح لهم بالانضمام.",
            groupCode: "رمز المجموعة",
            password: "كلمة المرور",
            copyCode: "نسخ الرمز",
            copyPassword: "نسخ كلمة المرور",
            copied: "تم النسخ!",
            shareInstructions: "أرسل هذه التفاصيل إلى أصدقائك ليتمكنوا من الانضمام إلى مجموعتك."
        },
        authRequired: {
            title: "سجّل الدخول أو تابع كضيف",
            description: "تحتاج غرف المجموعات إلى تسجيل دخول ضيف على الأقل. تابع كضيف باستخدام اسم مستخدم PikDB فقط (50 ميجابايت مشاركة)، أو سجّل الدخول بحساب كامل للمشاركة بلا حدود.",
            authButton: "المتابعة مع المصادقة",
            guestButton: "المتابعة كضيف",
            redirecting: "جارٍ إعادة التوجيه...",
            close: "العودة"
        },
        completeProfile: {
            title: "أكمل ملفك الشخصي",
            description: "اختر اسم مستخدم لغرفة المجموعة. هكذا سيراك الآخرون.",
            nameLabel: "اسم المستخدم",
            namePlaceholder: "أدخل اسم المستخدم",
            continue: "متابعة",
            wait: "يرجى الانتظار...",
        },
        groupBlocked: {
            title: "الوصول إلى المجموعة مقيد",
            description: "تم تقييد وصولك إلى غرفة المجموعة بسبب مخالفة السياسة. إذا كنت تعتقد أن هذا خطأ، يرجى الاتصال بفريق الدعم للاستئناف.",
            contactSupport: "التواصل مع الدعم",
            goBack: "العودة"
        }
    },

    // نصوص إضافية لمكونات غرفة المجموعة
    extra: {
        groupsList: {
            codeCopied: "تم نسخ الرمز!",
            codeCopiedDesc: "تم نسخ رمز المجموعة إلى الحافظة.",
            groupCode: "رمز المجموعة"
        },
        groupUploader: {
            fileTooLarge: "الملف كبير جداً",
            fileTooLargeDesc: "يرجى اختيار صورة أقل من 60 ميجابايت.",
            successTitle: "تم رفع الصورة بنجاح!",
            successDescription: "تمت مشاركة {name} مع المجموعة.",
            failedTitle: "فشل الرفع",
            failedDescription: "حدث خطأ أثناء رفع صورتك."
        },
        imageUploader: {
            fileTooLarge: "الملف كبير جداً",
            fileTooLargeDesc: "يرجى اختيار صورة أقل من 60 ميجابايت.",
            readyToSend: "جاهز للإرسال",
            clickToSelect: "انقر لاختيار صورة للمشاركة",
            uploaded: "تم الرفع",
            uploading: "جارٍ الرفع...",
            sendImage: "إرسال الصورة",
            failedTitle: "فشل الرفع",
            failedDescription: "حدث خطأ أثناء رفع صورتك."
        },
        imageModal: {
            units: ["بايت", "KB", "MB", "GB"],
            zeroBytes: "0 بايت"
        },
        groupImageList: {
            bytes: " بايت",
            you: "أنت",
            image: "صورة"
        },
        groupHeader: {
            namePlaceholder: "أدخل اسم المجموعة",
            leave: "مغادرة"
        },
        groupStats: {
            namePlaceholder: "أدخل اسم المجموعة",
            created: "تاريخ الإنشاء",
            recently: "مؤخراً"
        },
        shareCode: {
            shareAccess: "مشاركة الوصول",
            title: "مشاركة الوصول إلى المجموعة",
            description: "شارك رمز المجموعة مع الآخرين للسماح لهم بالانضمام.",
            groupCode: "رمز المجموعة",
            copied: "تم النسخ إلى الحافظة!",
            tip: "نصيحة:",
            tipText: "شارك هذا الرمز مع أصدقائك ليتمكنوا من الانضمام والبدء في مشاركة الصور معاً!"
        },
        joinGroup: {
            successTitle: "تم الانضمام إلى المجموعة بنجاح!",
            successDescription: "مرحباً بك في غرفة المجموعة.",
            failedTitle: "فشل الانضمام إلى المجموعة",
            failedDescription: "بيانات اعتماد غير صالحة أو المجموعة غير موجودة.",
            errorTitle: "خطأ",
            errorDescription: "فشل الانضمام إلى المجموعة. يرجى المحاولة مرة أخرى."
        },
        createGroup: {
            tryAgain: "يرجى المحاولة مرة أخرى.",
            failedDescription: "فشل إنشاء المجموعة. يرجى المحاولة مرة أخرى.",
            copiedDescription: "تم نسخ {type} المجموعة إلى الحافظة."
        }
    }
}

export const deGroup = {
    // Hauptseite der Gruppe
    main: {
        title: "Bilder in privaten Gruppen teilen",
        subtitle: "Erstelle eine sichere private Gruppe mit Code und Passwort und teile dann Bilder mit deinen Freunden.",
        welcome: "Willkommen,",
        loading: "Wird geladen..."
    },

    // Karten zum Erstellen/Beitreten von Gruppen
    cards: {
        create: {
            title: "Gruppe erstellen",
            description: "Starte eine neue sichere Gruppe zum Teilen von Bildern",
            button: "Gruppe erstellen"
        },
        join: {
            title: "Gruppe beitreten",
            description: "Gib Code und Passwort ein, um einer bestehenden Gruppe beizutreten",
            button: "Gruppe beitreten"
        }
    },

    // Bereich „Deine Gruppen"
    groups: {
        title: "Deine Gruppen",
        subtitle: "Klicke auf eine beliebige Gruppe, um Bilder weiter zu teilen",
        noGroups: "Noch keine Gruppen vorhanden. Erstelle oder tritt deiner ersten Gruppe bei.",
        groupRoom: "Gruppenraum",
        openChat: "Chat öffnen",
        remove: "Gruppe entfernen",
        removeConfirm: {
            title: "Gruppe entfernen",
            description: "Möchtest du diese Gruppe wirklich aus deiner Liste entfernen? Du kannst später jederzeit mit dem Gruppencode und Passwort wieder beitreten.",
            cancel: "Abbrechen",
            confirm: "Entfernen"
        },
        removed: {
            title: "Gruppe entfernt",
            description: "Die Gruppe wurde aus deiner Liste entfernt."
        }
    },

    // Gruppen-Header
    header: {
        members: "Mitglieder",
        images: "Bilder",
        upload: "Hochladen",
        search: "Bilder oder Benutzer suchen...",
        groupDashboard: "Gruppen-Dashboard"
    },

    // Gruppen-Dashboard
    dashboard: {
        loadingGroup: "Gruppe wird geladen...",
        invalidGroup: "Ungültige Gruppe oder Zugriff verweigert",
        failedToLoad: "Gruppe konnte nicht geladen werden. Weiterleitung zur Startseite...",
        noImages: "Im Chat geteilte Bilder werden hier angezeigt"
    },

    // Galerieansicht
    gallery: {
        searchPlaceholder: "Bilder oder Benutzer suchen...",
        noImagesMatch: "Keine Bilder entsprechen deiner Suche",
        viewModes: {
            grid: "Rasteransicht",
            list: "Listenansicht"
        }
    },

    // Seitenleiste mit Gruppeninformationen
    info: {
        title: "Gruppeninformationen",
        members: "Mitglieder",
        groupCode: "Gruppencode",
        noMembers: "Keine Mitglieder gefunden",
        joined: "Beigetreten"
    },

    // Aktionen
    actions: {
        create: "Erstellen",
        join: "Beitreten",
        cancel: "Abbrechen",
        save: "Speichern",
        update: "Aktualisieren",
        delete: "Löschen",
        rename: "Umbenennen",
        close: "Schließen",
        back: "Zurück",
        download: "Herunterladen"
    },

    // Dateioperationen
    file: {
        download: "Herunterladen",
        view: "Ansehen",
        delete: "Löschen",
        share: "Teilen",
        size: "Dateigröße",
        type: "Typ",
        uploadedBy: "Hochgeladen von"
    },

    // Statusmeldungen
    status: {
        uploading: "Wird hochgeladen...",
        updating: "Wird aktualisiert...",
        loading: "Wird geladen...",
        success: "Erfolg",
        error: "Fehler"
    },

    // Modale Fenster
    modals: {
        createGroup: {
            title: "Neue Gruppe erstellen",
            titleSuccess: "Gruppe erfolgreich erstellt!",
            description: "Erstelle eine sichere private Gruppe zum Teilen von Bildern mit Freunden.",
            descriptionSuccess: "Teile diese Zugangsdaten mit anderen, damit sie deiner Gruppe beitreten können.",
            nameLabel: "Gruppenname",
            namePlaceholder: "Gruppennamen eingeben",
            passwordLabel: "Passwort",
            passwordPlaceholder: "Gruppenpasswort eingeben",
            creating: "Wird erstellt...",
            create: "Gruppe erstellen",
            successTitle: "Gruppe erfolgreich erstellt!",
            successDescription: "Teile den Code und das Passwort mit anderen, damit sie beitreten können.",
            groupCode: "Gruppencode",
            password: "Passwort",
            important: "Wichtig:",
            shareNote: "Sowohl der Code als auch das Passwort sind erforderlich, um der Gruppe beizutreten. Stelle sicher, dass du beide mit deinen Freunden teilst.",
            enterGroup: "Gruppe beitreten",
            copied: "kopiert!"
        },
        joinGroup: {
            title: "Bestehender Gruppe beitreten",
            description: "Beitritt als {username}. Gib den Gruppencode und das Passwort ein.",
            codeLabel: "Gruppencode",
            codePlaceholder: "6-stelligen Gruppencode eingeben",
            passwordLabel: "Passwort",
            passwordPlaceholder: "Gruppenpasswort eingeben",
            cancel: "Abbrechen",
            joining: "Beitritt...",
            join: "Gruppe beitreten"
        },
        upload: {
            title: "Bild in Gruppe hochladen",
            description: "Wähle Bilder zum Teilen mit der Gruppe aus.",
            click: "Klicken, um ein Bild auszuwählen",
            tap: "Tippen, um Bild auszuwählen",
            format: "PNG, JPG, GIF bis 60 MB",
            share: "Wird als {username} geteilt",
            uploaded: "hochgeladen",
            choose: "Andere auswählen",
            change: "Bild ändern",
            uploading: "Wird hochgeladen",
            upload: "Bilder hochladen",
            shareImg: "Bild teilen",
            sharee: "Teilen",
        },
        groupList: {
            noShared: "Noch keine Bilder geteilt",
            noSharedDesc: "Lade ein Bild hoch, um zu beginnen",
            image: "Bild",
            user: "Benutzer",
            date: "Datum",
            size: "Größe",
            actions: "Aktionen",
            shared: "Geteilte Bilder",
            list: "Liste",
            grid: "Raster",
        },
        image: {
            shared: "Geteilt von",
            download: "Herunterladen",
        },
        share: {
            title: "Gruppe teilen",
            description: "Teile diesen Gruppencode und das Passwort mit anderen, damit sie beitreten können.",
            groupCode: "Gruppencode",
            password: "Passwort",
            copyCode: "Code kopieren",
            copyPassword: "Passwort kopieren",
            copied: "Kopiert!",
            shareInstructions: "Sende diese Details an Freunde, damit sie deiner Gruppe beitreten können."
        },
        authRequired: {
            title: "Anmelden oder als Gast fortfahren",
            description: "Gruppenräume benötigen mindestens eine Gastanmeldung. Fahre als Gast mit nur einem PikDB-Benutzernamen fort (50 MB geteilt) oder melde dich mit einem vollständigen Konto für unbegrenztes Teilen an.",
            authButton: "Mit Authentifizierung fortfahren",
            guestButton: "Als Gast fortfahren",
            redirecting: "Weiterleitung...",
            close: "Zurück"
        },
        completeProfile: {
            title: "Profil vervollständigen",
            description: "Wähle einen Benutzernamen für den Gruppenraum. So sehen dich andere.",
            nameLabel: "Benutzername",
            namePlaceholder: "Benutzernamen eingeben",
            continue: "Fortfahren",
            wait: "Bitte warten...",
        },
        groupBlocked: {
            title: "Gruppenzugriff eingeschränkt",
            description: "Dein Zugriff auf den Gruppenraum wurde aufgrund einer Richtlinienverletzung eingeschränkt. Wenn du glaubst, dass dies ein Fehler ist, wende dich bitte an unser Support-Team.",
            contactSupport: "Support kontaktieren",
            goBack: "Zurück"
        }
    },

    // Zusätzliche Zeichenfolgen für Gruppenraum-Komponenten
    extra: {
        groupsList: {
            codeCopied: "Code kopiert!",
            codeCopiedDesc: "Der Gruppencode wurde in die Zwischenablage kopiert.",
            groupCode: "Gruppencode"
        },
        groupUploader: {
            fileTooLarge: "Datei zu groß",
            fileTooLargeDesc: "Bitte wähle ein Bild unter 60 MB aus.",
            successTitle: "Bild erfolgreich hochgeladen!",
            successDescription: "{name} wurde mit der Gruppe geteilt.",
            failedTitle: "Hochladen fehlgeschlagen",
            failedDescription: "Beim Hochladen deines Bildes ist ein Fehler aufgetreten."
        },
        imageUploader: {
            fileTooLarge: "Datei zu groß",
            fileTooLargeDesc: "Bitte wähle ein Bild unter 60 MB aus.",
            readyToSend: "Bereit zum Senden",
            clickToSelect: "Klicken, um ein Bild zum Teilen auszuwählen",
            uploaded: "hochgeladen",
            uploading: "Wird hochgeladen...",
            sendImage: "Bild senden",
            failedTitle: "Hochladen fehlgeschlagen",
            failedDescription: "Beim Hochladen deines Bildes ist ein Fehler aufgetreten."
        },
        imageModal: {
            units: ["Bytes", "KB", "MB", "GB"],
            zeroBytes: "0 Bytes"
        },
        groupImageList: {
            bytes: " Bytes",
            you: "Du",
            image: "Bild"
        },
        groupHeader: {
            namePlaceholder: "Gruppennamen eingeben",
            leave: "Verlassen"
        },
        groupStats: {
            namePlaceholder: "Gruppennamen eingeben",
            created: "Erstellt",
            recently: "kürzlich"
        },
        shareCode: {
            shareAccess: "Zugang teilen",
            title: "Gruppenzugang teilen",
            description: "Teile den Gruppencode mit anderen, damit sie deiner Gruppe beitreten können.",
            groupCode: "Gruppencode",
            copied: "In die Zwischenablage kopiert!",
            tip: "Tipp:",
            tipText: "Teile diesen Code mit Freunden, damit sie beitreten und gemeinsam Bilder teilen können!"
        },
        joinGroup: {
            successTitle: "Erfolgreich der Gruppe beigetreten!",
            successDescription: "Willkommen im Gruppenraum.",
            failedTitle: "Beitritt zur Gruppe fehlgeschlagen",
            failedDescription: "Ungültige Anmeldedaten oder Gruppe nicht gefunden.",
            errorTitle: "Fehler",
            errorDescription: "Beitritt zur Gruppe fehlgeschlagen. Bitte versuche es erneut."
        },
        createGroup: {
            tryAgain: "Bitte versuche es erneut.",
            failedDescription: "Gruppe konnte nicht erstellt werden. Bitte versuche es erneut.",
            copiedDescription: "Gruppe {type} wurde in die Zwischenablage kopiert."
        }
    }
}

export const filGroup = {
    // Pangunahing pahina ng grupo
    main: {
        title: "Magbahagi ng mga Larawan sa Pribadong Grupo",
        subtitle: "Gumawa ng secure na pribadong grupo gamit ang code at password, pagkatapos ay magbahagi ng mga larawan sa iyong mga kaibigan.",
        welcome: "Maligayang pagdating,",
        loading: "Naglo-load..."
    },

    // Mga card para sa paggawa/pagsali sa grupo
    cards: {
        create: {
            title: "Gumawa ng Grupo",
            description: "Magsimula ng bagong secure na grupo para sa pagbabahagi ng mga larawan",
            button: "Gumawa ng Grupo"
        },
        join: {
            title: "Sumali sa Grupo",
            description: "Ilagay ang code at password para sumali sa umiiral na grupo",
            button: "Sumali sa Grupo"
        }
    },

    // Seksyon ng iyong mga grupo
    groups: {
        title: "Ang Mga Grupo Mo",
        subtitle: "Mag-click sa anumang grupo para magpatuloy sa pagbabahagi ng mga larawan",
        noGroups: "Wala pang mga grupo. Gumawa o sumali sa iyong unang grupo para magsimula.",
        groupRoom: "Sala ng Grupo",
        openChat: "Buksan ang Chat",
        remove: "Alisin ang Grupo",
        removeConfirm: {
            title: "Alisin ang Grupo",
            description: "Sigurado ka bang gusto mong alisin ang grupong ito sa iyong listahan? Maaari kang muling sumali anumang oras gamit ang group code at password.",
            cancel: "Kanselahin",
            confirm: "Alisin"
        },
        removed: {
            title: "Naalis ang grupo",
            description: "Naalis na ang grupo sa iyong listahan."
        }
    },

    // Header ng grupo
    header: {
        members: "mga miyembro",
        images: "mga larawan",
        upload: "Mag-upload",
        search: "Maghanap ng mga larawan o user...",
        groupDashboard: "Dashboard ng Grupo"
    },

    // Dashboard ng grupo
    dashboard: {
        loadingGroup: "Nilo-load ang grupo...",
        invalidGroup: "Hindi wastong grupo o tinanggihan ang access",
        failedToLoad: "Nabigong i-load ang grupo. Nagre-redirect sa home...",
        noImages: "Ang mga larawang naibahagi sa chat ay lalabas dito"
    },

    // Gallery view
    gallery: {
        searchPlaceholder: "Maghanap ng mga larawan o user...",
        noImagesMatch: "Walang larawan na tumutugma sa iyong paghahanap",
        viewModes: {
            grid: "Grid View",
            list: "List View"
        }
    },

    // Sidebar ng impormasyon ng grupo
    info: {
        title: "Impormasyon ng Grupo",
        members: "Mga Miyembro",
        groupCode: "Group Code",
        noMembers: "Walang nahanap na miyembro",
        joined: "Sumali"
    },

    // Mga aksyon
    actions: {
        create: "Gumawa",
        join: "Sumali",
        cancel: "Kanselahin",
        save: "I-save",
        update: "I-update",
        delete: "Tanggalin",
        rename: "Palitan ang pangalan",
        close: "Isara",
        back: "Bumalik",
        download: "I-download"
    },

    // Mga operasyon sa file
    file: {
        download: "I-download",
        view: "Tingnan",
        delete: "Tanggalin",
        share: "Ibahagi",
        size: "Laki ng file",
        type: "Uri",
        uploadedBy: "Na-upload ni"
    },

    // Mga mensahe ng status
    status: {
        uploading: "Naguu-upload...",
        updating: "Nag-uupdate...",
        loading: "Naglo-load...",
        success: "Tagumpay",
        error: "Error"
    },

    // Mga modal
    modals: {
        createGroup: {
            title: "Gumawa ng Bagong Grupo",
            titleSuccess: "Matagumpay na Nagawa ang Grupo!",
            description: "Gumawa ng secure na pribadong grupo para sa pagbabahagi ng mga larawan sa mga kaibigan.",
            descriptionSuccess: "Ibahagi ang mga credentials na ito sa iba para makasali sila sa iyong grupo.",
            nameLabel: "Pangalan ng Grupo",
            namePlaceholder: "Ilagay ang pangalan ng grupo",
            passwordLabel: "Password",
            passwordPlaceholder: "Ilagay ang password ng grupo",
            creating: "Ginagawa...",
            create: "Gumawa ng Grupo",
            successTitle: "Matagumpay na nagawa ang grupo!",
            successDescription: "Ibahagi ang code at password sa iba para makasali sila.",
            groupCode: "Group Code",
            password: "Password",
            important: "Mahalaga:",
            shareNote: "Parehong kailangan ang code at password para makasali sa grupo. Tiyaking ibinahagi mo pareho sa iyong mga kaibigan.",
            enterGroup: "Pumasok sa Grupo",
            copied: "nakopya!"
        },
        joinGroup: {
            title: "Sumali sa Umiiral na Grupo",
            description: "Sumasali bilang {username}. Ilagay ang group code at password para sumali.",
            codeLabel: "Group Code",
            codePlaceholder: "Ilagay ang 6-character na group code",
            passwordLabel: "Password",
            passwordPlaceholder: "Ilagay ang password ng grupo",
            cancel: "Kanselahin",
            joining: "Sumasali...",
            join: "Sumali sa Grupo"
        },
        upload: {
            title: "Mag-upload ng Larawan sa Grupo",
            description: "Pumili ng mga larawan para ibahagi sa grupo.",
            click: "I-click para pumili ng larawan",
            tap: "I-tap para pumili ng larawan",
            format: "PNG, JPG, GIF hanggang 60MB",
            share: "Ibabahagi bilang {username}",
            uploaded: "na-upload",
            choose: "Pumili ng Iba",
            change: "Palitan ang Larawan",
            uploading: "Naguu-upload",
            upload: "Mag-upload ng mga Larawan",
            shareImg: "Ibahagi ang Larawan",
            sharee: "Ibahagi",
        },
        groupList: {
            noShared: "Wala pang naibahaging mga larawan",
            noSharedDesc: "Mag-upload ng larawan para magsimula",
            image: "Larawan",
            user: "User",
            date: "Petsa",
            size: "Laki",
            actions: "Mga Aksyon",
            shared: "Mga Naibahaging Larawan",
            list: "Listahan",
            grid: "Grid",
        },
        image: {
            shared: "Ibinahagi ni",
            download: "I-download",
        },
        share: {
            title: "Ibahagi ang Grupo",
            description: "Ibahagi ang group code at password na ito sa iba para makasali sila.",
            groupCode: "Group Code",
            password: "Password",
            copyCode: "Kopyahin ang Code",
            copyPassword: "Kopyahin ang Password",
            copied: "Nakopya!",
            shareInstructions: "Ipadala ang mga detalyeng ito sa mga kaibigan para makasali sila sa iyong grupo."
        },
        authRequired: {
            title: "Mag-sign in o magpatuloy bilang guest",
            description: "Kailangan ng group rooms ang kahit isang guest login. Magpatuloy bilang guest gamit ang PikDB username lang (50 MB na shared) o mag-sign in gamit ang full account para sa walang limitasyong pagbabahagi.",
            authButton: "Magpatuloy gamit ang Authentication",
            guestButton: "Magpatuloy bilang Guest",
            redirecting: "Nagre-redirect...",
            close: "Bumalik"
        },
        completeProfile: {
            title: "Kumpletuhin ang iyong profile",
            description: "Pumili ng username para sa Group Room. Ganito ka makikita ng iba.",
            nameLabel: "Username",
            namePlaceholder: "Ilagay ang iyong username",
            continue: "Magpatuloy",
            wait: "Mangyaring maghintay...",
        },
        groupBlocked: {
            title: "Limitado ang Access sa Grupo",
            description: "Na-restrict ang iyong access sa Group Room dahil sa paglabag sa patakaran. Kung sa tingin mo ay mali ito, makipag-ugnayan sa aming support team para mag-appeal.",
            contactSupport: "Makipag-ugnayan sa Support",
            goBack: "Bumalik"
        }
    },

    // Karagdagang mga string para sa mga component ng group room
    extra: {
        groupsList: {
            codeCopied: "Nakopya ang code!",
            codeCopiedDesc: "Nakopya na ang group code sa clipboard.",
            groupCode: "Group Code"
        },
        groupUploader: {
            fileTooLarge: "Masyadong malaki ang file",
            fileTooLargeDesc: "Mangyaring pumili ng larawan na mas mababa sa 60MB.",
            successTitle: "Matagumpay na na-upload ang larawan!",
            successDescription: "Naibahagi na ang {name} sa grupo.",
            failedTitle: "Nabigo ang pag-upload",
            failedDescription: "Nagkaroon ng error habang ina-upload ang iyong larawan."
        },
        imageUploader: {
            fileTooLarge: "Masyadong malaki ang file",
            fileTooLargeDesc: "Mangyaring pumili ng larawan na mas mababa sa 60MB.",
            readyToSend: "Handa nang ipadala",
            clickToSelect: "I-click para pumili ng larawan na ibabahagi",
            uploaded: "na-upload",
            uploading: "Naguu-upload...",
            sendImage: "Ipadala ang Larawan",
            failedTitle: "Nabigo ang pag-upload",
            failedDescription: "Nagkaroon ng error habang ina-upload ang iyong larawan."
        },
        imageModal: {
            units: ["Bytes", "KB", "MB", "GB"],
            zeroBytes: "0 Bytes"
        },
        groupImageList: {
            bytes: " bytes",
            you: "Ikaw",
            image: "Larawan"
        },
        groupHeader: {
            namePlaceholder: "Ilagay ang pangalan ng grupo",
            leave: "Umalis"
        },
        groupStats: {
            namePlaceholder: "Ilagay ang pangalan ng grupo",
            created: "Ginawa",
            recently: "kamakailan"
        },
        shareCode: {
            shareAccess: "Ibahagi ang Access",
            title: "Ibahagi ang Group Access",
            description: "Ibahagi ang group code sa iba para makasali sila sa iyong grupo.",
            groupCode: "Group Code",
            copied: "Nakopya sa clipboard!",
            tip: "Tip:",
            tipText: "Ibahagi ang code na ito sa mga kaibigan para makasali sila at magsimulang magbahagi ng mga larawan nang magkasama!"
        },
        joinGroup: {
            successTitle: "Matagumpay na nakasali sa grupo!",
            successDescription: "Maligayang pagdating sa group room.",
            failedTitle: "Nabigong makasali sa grupo",
            failedDescription: "Hindi wastong credentials o hindi nahanap ang grupo.",
            errorTitle: "Error",
            errorDescription: "Nabigong makasali sa grupo. Mangyaring subukang muli."
        },
        createGroup: {
            tryAgain: "Mangyaring subukang muli.",
            failedDescription: "Nabigong gumawa ng grupo. Mangyaring subukang muli.",
            copiedDescription: "Ang group {type} ay nakopya na sa clipboard."
        }
    }
}

export const viGroup = {
    // Trang nhóm chính
    main: {
        title: "Chia sẻ hình ảnh trong nhóm riêng",
        subtitle: "Tạo một nhóm riêng an toàn với mã và mật khẩu, sau đó chia sẻ hình ảnh với bạn bè.",
        welcome: "Chào mừng,",
        loading: "Đang tải..."
    },

    // Thẻ tạo/tham gia nhóm
    cards: {
        create: {
            title: "Tạo nhóm",
            description: "Bắt đầu một nhóm an toàn mới để chia sẻ hình ảnh",
            button: "Tạo nhóm"
        },
        join: {
            title: "Tham gia nhóm",
            description: "Nhập mã và mật khẩu để tham gia nhóm hiện có",
            button: "Tham gia nhóm"
        }
    },

    // Phần nhóm của bạn
    groups: {
        title: "Nhóm của bạn",
        subtitle: "Nhấp vào bất kỳ nhóm nào để tiếp tục chia sẻ hình ảnh",
        noGroups: "Chưa có nhóm nào. Tạo hoặc tham gia nhóm đầu tiên để bắt đầu.",
        groupRoom: "Phòng nhóm",
        openChat: "Mở trò chuyện",
        remove: "Xóa nhóm",
        removeConfirm: {
            title: "Xóa nhóm",
            description: "Bạn có chắc chắn muốn xóa nhóm này khỏi danh sách không? Bạn luôn có thể tham gia lại sau bằng mã nhóm và mật khẩu.",
            cancel: "Hủy",
            confirm: "Xóa"
        },
        removed: {
            title: "Đã xóa nhóm",
            description: "Nhóm đã được xóa khỏi danh sách của bạn."
        }
    },

    // Đầu trang nhóm
    header: {
        members: "thành viên",
        images: "hình ảnh",
        upload: "Tải lên",
        search: "Tìm kiếm hình ảnh hoặc người dùng...",
        groupDashboard: "Bảng điều khiển nhóm"
    },

    // Bảng điều khiển nhóm
    dashboard: {
        loadingGroup: "Đang tải nhóm...",
        invalidGroup: "Nhóm không hợp lệ hoặc truy cập bị từ chối",
        failedToLoad: "Không thể tải nhóm. Đang chuyển hướng về trang chủ...",
        noImages: "Hình ảnh được chia sẻ trong trò chuyện sẽ xuất hiện ở đây"
    },

    // Chế độ xem thư viện
    gallery: {
        searchPlaceholder: "Tìm kiếm hình ảnh hoặc người dùng...",
        noImagesMatch: "Không có hình ảnh phù hợp với tìm kiếm của bạn",
        viewModes: {
            grid: "Chế độ xem lưới",
            list: "Chế độ xem danh sách"
        }
    },

    // Thanh bên thông tin nhóm
    info: {
        title: "Thông tin nhóm",
        members: "Thành viên",
        groupCode: "Mã nhóm",
        noMembers: "Không tìm thấy thành viên",
        joined: "Đã tham gia"
    },

    // Hành động
    actions: {
        create: "Tạo",
        join: "Tham gia",
        cancel: "Hủy",
        save: "Lưu",
        update: "Cập nhật",
        delete: "Xóa",
        rename: "Đổi tên",
        close: "Đóng",
        back: "Quay lại",
        download: "Tải xuống"
    },

    // Thao tác tệp
    file: {
        download: "Tải xuống",
        view: "Xem",
        delete: "Xóa",
        share: "Chia sẻ",
        size: "Kích thước tệp",
        type: "Loại",
        uploadedBy: "Tải lên bởi"
    },

    // Thông báo trạng thái
    status: {
        uploading: "Đang tải lên...",
        updating: "Đang cập nhật...",
        loading: "Đang tải...",
        success: "Thành công",
        error: "Lỗi"
    },

    // Hộp thoại
    modals: {
        createGroup: {
            title: "Tạo nhóm mới",
            titleSuccess: "Tạo nhóm thành công!",
            description: "Tạo một nhóm riêng an toàn để chia sẻ hình ảnh với bạn bè.",
            descriptionSuccess: "Chia sẻ thông tin đăng nhập này với người khác để họ có thể tham gia nhóm của bạn.",
            nameLabel: "Tên nhóm",
            namePlaceholder: "Nhập tên nhóm",
            passwordLabel: "Mật khẩu",
            passwordPlaceholder: "Nhập mật khẩu nhóm",
            creating: "Đang tạo...",
            create: "Tạo nhóm",
            successTitle: "Tạo nhóm thành công!",
            successDescription: "Chia sẻ mã và mật khẩu với người khác để họ tham gia.",
            groupCode: "Mã nhóm",
            password: "Mật khẩu",
            important: "Quan trọng:",
            shareNote: "Cần cả mã và mật khẩu để tham gia nhóm. Hãy đảm bảo chia sẻ cả hai với bạn bè của bạn.",
            enterGroup: "Vào nhóm",
            copied: "đã sao chép!"
        },
        joinGroup: {
            title: "Tham gia nhóm hiện có",
            description: "Đang tham gia với tư cách {username}. Nhập mã nhóm và mật khẩu để tham gia.",
            codeLabel: "Mã nhóm",
            codePlaceholder: "Nhập mã nhóm 6 ký tự",
            passwordLabel: "Mật khẩu",
            passwordPlaceholder: "Nhập mật khẩu nhóm",
            cancel: "Hủy",
            joining: "Đang tham gia...",
            join: "Tham gia nhóm"
        },
        upload: {
            title: "Tải hình ảnh lên nhóm",
            description: "Chọn hình ảnh để chia sẻ với nhóm.",
            click: "Nhấp để chọn hình ảnh",
            tap: "Chạm để chọn hình ảnh",
            format: "PNG, JPG, GIF tối đa 60MB",
            share: "Sẽ được chia sẻ với tư cách {username}",
            uploaded: "đã tải lên",
            choose: "Chọn ảnh khác",
            change: "Đổi hình ảnh",
            uploading: "Đang tải lên",
            upload: "Tải hình ảnh lên",
            shareImg: "Chia sẻ hình ảnh",
            sharee: "Chia sẻ",
        },
        groupList: {
            noShared: "Chưa có hình ảnh nào được chia sẻ",
            noSharedDesc: "Tải lên một hình ảnh để bắt đầu",
            image: "Hình ảnh",
            user: "Người dùng",
            date: "Ngày",
            size: "Kích thước",
            actions: "Hành động",
            shared: "Hình ảnh đã chia sẻ",
            list: "Danh sách",
            grid: "Lưới",
        },
        image: {
            shared: "Chia sẻ bởi",
            download: "Tải xuống",
        },
        share: {
            title: "Chia sẻ nhóm",
            description: "Chia sẻ mã nhóm và mật khẩu này với người khác để họ tham gia.",
            groupCode: "Mã nhóm",
            password: "Mật khẩu",
            copyCode: "Sao chép mã",
            copyPassword: "Sao chép mật khẩu",
            copied: "Đã sao chép!",
            shareInstructions: "Gửi thông tin này cho bạn bè để họ tham gia nhóm của bạn."
        },
        authRequired: {
            title: "Đăng nhập hoặc tiếp tục với tư cách khách",
            description: "Phòng nhóm cần ít nhất một đăng nhập khách. Tiếp tục với tư cách khách chỉ với tên người dùng PikDB (50 MB chia sẻ) hoặc đăng nhập bằng tài khoản đầy đủ để chia sẻ không giới hạn.",
            authButton: "Tiếp tục với xác thực",
            guestButton: "Tiếp tục với tư cách khách",
            redirecting: "Đang chuyển hướng...",
            close: "Quay lại"
        },
        completeProfile: {
            title: "Hoàn thiện hồ sơ của bạn",
            description: "Chọn tên người dùng cho Phòng nhóm. Đây là cách người khác sẽ thấy bạn.",
            nameLabel: "Tên người dùng",
            namePlaceholder: "Nhập tên người dùng",
            continue: "Tiếp tục",
            wait: "Vui lòng đợi...",
        },
        groupBlocked: {
            title: "Quyền truy cập nhóm bị hạn chế",
            description: "Quyền truy cập Phòng nhóm của bạn bị hạn chế do vi phạm chính sách. Nếu bạn cho rằng đây là nhầm lẫn, vui lòng liên hệ đội ngũ hỗ trợ để kháng cáo.",
            contactSupport: "Liên hệ hỗ trợ",
            goBack: "Quay lại"
        }
    },

    // Chuỗi bổ sung cho các thành phần phòng nhóm
    extra: {
        groupsList: {
            codeCopied: "Đã sao chép mã!",
            codeCopiedDesc: "Mã nhóm đã được sao chép vào bộ nhớ tạm.",
            groupCode: "Mã nhóm"
        },
        groupUploader: {
            fileTooLarge: "Tệp quá lớn",
            fileTooLargeDesc: "Vui lòng chọn hình ảnh dưới 60MB.",
            successTitle: "Tải hình ảnh lên thành công!",
            successDescription: "{name} đã được chia sẻ với nhóm.",
            failedTitle: "Tải lên thất bại",
            failedDescription: "Đã xảy ra lỗi khi tải hình ảnh của bạn lên."
        },
        imageUploader: {
            fileTooLarge: "Tệp quá lớn",
            fileTooLargeDesc: "Vui lòng chọn hình ảnh dưới 60MB.",
            readyToSend: "Sẵn sàng gửi",
            clickToSelect: "Nhấp để chọn hình ảnh để chia sẻ",
            uploaded: "đã tải lên",
            uploading: "Đang tải lên...",
            sendImage: "Gửi hình ảnh",
            failedTitle: "Tải lên thất bại",
            failedDescription: "Đã xảy ra lỗi khi tải hình ảnh của bạn lên."
        },
        imageModal: {
            units: ["Bytes", "KB", "MB", "GB"],
            zeroBytes: "0 Bytes"
        },
        groupImageList: {
            bytes: " bytes",
            you: "Bạn",
            image: "Hình ảnh"
        },
        groupHeader: {
            namePlaceholder: "Nhập tên nhóm",
            leave: "Rời khỏi"
        },
        groupStats: {
            namePlaceholder: "Nhập tên nhóm",
            created: "Đã tạo",
            recently: "gần đây"
        },
        shareCode: {
            shareAccess: "Chia sẻ quyền truy cập",
            title: "Chia sẻ quyền truy cập nhóm",
            description: "Chia sẻ mã nhóm với người khác để họ tham gia nhóm của bạn.",
            groupCode: "Mã nhóm",
            copied: "Đã sao chép vào bộ nhớ tạm!",
            tip: "Mẹo:",
            tipText: "Chia sẻ mã này với bạn bè để họ tham gia và bắt đầu chia sẻ hình ảnh cùng nhau!"
        },
        joinGroup: {
            successTitle: "Tham gia nhóm thành công!",
            successDescription: "Chào mừng đến với phòng nhóm.",
            failedTitle: "Không thể tham gia nhóm",
            failedDescription: "Thông tin không hợp lệ hoặc không tìm thấy nhóm.",
            errorTitle: "Lỗi",
            errorDescription: "Không thể tham gia nhóm. Vui lòng thử lại."
        },
        createGroup: {
            tryAgain: "Vui lòng thử lại.",
            failedDescription: "Không thể tạo nhóm. Vui lòng thử lại.",
            copiedDescription: "Nhóm {type} đã được sao chép vào bộ nhớ tạm."
        }
    }
}

export const bnGroup = {
    // প্রধান গ্রুপ পৃষ্ঠা
    main: {
        title: "ব্যক্তিগত গ্রুপে ছবি শেয়ার করুন",
        subtitle: "কোড এবং পাসওয়ার্ড দিয়ে একটি সুরক্ষিত ব্যক্তিগত গ্রুপ তৈরি করুন, তারপর বন্ধুদের সাথে ছবি শেয়ার করুন।",
        welcome: "স্বাগতম,",
        loading: "লোড হচ্ছে..."
    },

    // গ্রুপ তৈরি/যোগদান কার্ড
    cards: {
        create: {
            title: "গ্রুপ তৈরি করুন",
            description: "ছবি শেয়ার করার জন্য একটি নতুন সুরক্ষিত গ্রুপ শুরু করুন",
            button: "গ্রুপ তৈরি করুন"
        },
        join: {
            title: "গ্রুপে যোগ দিন",
            description: "বিদ্যমান গ্রুপে যোগ দিতে কোড এবং পাসওয়ার্ড লিখুন",
            button: "গ্রুপে যোগ দিন"
        }
    },

    // আপনার গ্রুপ বিভাগ
    groups: {
        title: "আপনার গ্রুপসমূহ",
        subtitle: "ছবি শেয়ার চালিয়ে যেতে যেকোনো গ্রুপে ক্লিক করুন",
        noGroups: "এখনো কোনো গ্রুপ নেই। শুরু করতে আপনার প্রথম গ্রুপ তৈরি করুন বা যোগ দিন।",
        groupRoom: "গ্রুপ রুম",
        openChat: "চ্যাট খুলুন",
        remove: "গ্রুপ সরান",
        removeConfirm: {
            title: "গ্রুপ সরান",
            description: "আপনি কি নিশ্চিত যে আপনি এই গ্রুপটি আপনার তালিকা থেকে সরাতে চান? আপনি গ্রুপ কোড এবং পাসওয়ার্ড ব্যবহার করে যেকোনো সময় পুনরায় যোগ দিতে পারবেন।",
            cancel: "বাতিল",
            confirm: "সরান"
        },
        removed: {
            title: "গ্রুপ সরানো হয়েছে",
            description: "গ্রুপটি আপনার তালিকা থেকে সরানো হয়েছে।"
        }
    },

    // গ্রুপ হেডার
    header: {
        members: "সদস্য",
        images: "ছবি",
        upload: "আপলোড",
        search: "ছবি বা ব্যবহারকারী খুঁজুন...",
        groupDashboard: "গ্রুপ ড্যাশবোর্ড"
    },

    // গ্রুপ ড্যাশবোর্ড
    dashboard: {
        loadingGroup: "গ্রুপ লোড হচ্ছে...",
        invalidGroup: "অবৈধ গ্রুপ বা অ্যাক্সেস প্রত্যাখ্যান করা হয়েছে",
        failedToLoad: "গ্রুপ লোড করতে ব্যর্থ। হোমে পুনঃনির্দেশ করা হচ্ছে...",
        noImages: "চ্যাটে শেয়ার করা ছবি এখানে দেখা যাবে"
    },

    // গ্যালারি ভিউ
    gallery: {
        searchPlaceholder: "ছবি বা ব্যবহারকারী খুঁজুন...",
        noImagesMatch: "আপনার অনুসন্ধানের সাথে কোনো ছবি মিলছে না",
        viewModes: {
            grid: "গ্রিড ভিউ",
            list: "তালিকা ভিউ"
        }
    },

    // গ্রুপ তথ্য সাইডবার
    info: {
        title: "গ্রুপ তথ্য",
        members: "সদস্যগণ",
        groupCode: "গ্রুপ কোড",
        noMembers: "কোনো সদস্য পাওয়া যায়নি",
        joined: "যোগ দিয়েছেন"
    },

    // কার্যক্রম
    actions: {
        create: "তৈরি করুন",
        join: "যোগ দিন",
        cancel: "বাতিল",
        save: "সংরক্ষণ",
        update: "আপডেট",
        delete: "মুছুন",
        rename: "নাম পরিবর্তন",
        close: "বন্ধ করুন",
        back: "পেছনে",
        download: "ডাউনলোড"
    },

    // ফাইল অপারেশন
    file: {
        download: "ডাউনলোড",
        view: "দেখুন",
        delete: "মুছুন",
        share: "শেয়ার",
        size: "ফাইলের আকার",
        type: "ধরন",
        uploadedBy: "আপলোড করেছেন"
    },

    // স্ট্যাটাস বার্তা
    status: {
        uploading: "আপলোড হচ্ছে...",
        updating: "আপডেট হচ্ছে...",
        loading: "লোড হচ্ছে...",
        success: "সফল",
        error: "ত্রুটি"
    },

    // মোডাল
    modals: {
        createGroup: {
            title: "নতুন গ্রুপ তৈরি করুন",
            titleSuccess: "গ্রুপ সফলভাবে তৈরি হয়েছে!",
            description: "বন্ধুদের সাথে ছবি শেয়ার করার জন্য একটি সুরক্ষিত ব্যক্তিগত গ্রুপ তৈরি করুন।",
            descriptionSuccess: "অন্যদের সাথে এই শংসাপত্র শেয়ার করুন যাতে তারা আপনার গ্রুপে যোগ দিতে পারে।",
            nameLabel: "গ্রুপের নাম",
            namePlaceholder: "গ্রুপের নাম লিখুন",
            passwordLabel: "পাসওয়ার্ড",
            passwordPlaceholder: "গ্রুপের পাসওয়ার্ড লিখুন",
            creating: "তৈরি হচ্ছে...",
            create: "গ্রুপ তৈরি করুন",
            successTitle: "গ্রুপ সফলভাবে তৈরি হয়েছে!",
            successDescription: "অন্যদের যোগ দিতে দিতে কোড এবং পাসওয়ার্ড শেয়ার করুন।",
            groupCode: "গ্রুপ কোড",
            password: "পাসওয়ার্ড",
            important: "গুরুত্বপূর্ণ:",
            shareNote: "গ্রুপে যোগ দিতে কোড এবং পাসওয়ার্ড উভয়ই প্রয়োজন। নিশ্চিত করুন যে আপনি উভয়ই আপনার বন্ধুদের সাথে শেয়ার করেছেন।",
            enterGroup: "গ্রুপে প্রবেশ করুন",
            copied: "কপি হয়েছে!"
        },
        joinGroup: {
            title: "বিদ্যমান গ্রুপে যোগ দিন",
            description: "{username} হিসেবে যোগ দিচ্ছেন। যোগ দিতে গ্রুপ কোড এবং পাসওয়ার্ড লিখুন।",
            codeLabel: "গ্রুপ কোড",
            codePlaceholder: "৬-অক্ষরের গ্রুপ কোড লিখুন",
            passwordLabel: "পাসওয়ার্ড",
            passwordPlaceholder: "গ্রুপের পাসওয়ার্ড লিখুন",
            cancel: "বাতিল",
            joining: "যোগ দিচ্ছে...",
            join: "গ্রুপে যোগ দিন"
        },
        upload: {
            title: "গ্রুপে ছবি আপলোড করুন",
            description: "গ্রুপের সাথে শেয়ার করার জন্য ছবি নির্বাচন করুন।",
            click: "ছবি নির্বাচন করতে ক্লিক করুন",
            tap: "ছবি নির্বাচন করতে ট্যাপ করুন",
            format: "PNG, JPG, GIF সর্বোচ্চ 60MB",
            share: "{username} হিসেবে শেয়ার করা হবে",
            uploaded: "আপলোড হয়েছে",
            choose: "অন্য নির্বাচন করুন",
            change: "ছবি পরিবর্তন করুন",
            uploading: "আপলোড হচ্ছে",
            upload: "ছবি আপলোড করুন",
            shareImg: "ছবি শেয়ার করুন",
            sharee: "শেয়ার",
        },
        groupList: {
            noShared: "এখনো কোনো ছবি শেয়ার করা হয়নি",
            noSharedDesc: "শুরু করতে একটি ছবি আপলোড করুন",
            image: "ছবি",
            user: "ব্যবহারকারী",
            date: "তারিখ",
            size: "আকার",
            actions: "কার্যক্রম",
            shared: "শেয়ার করা ছবি",
            list: "তালিকা",
            grid: "গ্রিড",
        },
        image: {
            shared: "শেয়ার করেছেন",
            download: "ডাউনলোড",
        },
        share: {
            title: "গ্রুপ শেয়ার করুন",
            description: "অন্যদের যোগ দিতে দিতে এই গ্রুপ কোড এবং পাসওয়ার্ড শেয়ার করুন।",
            groupCode: "গ্রুপ কোড",
            password: "পাসওয়ার্ড",
            copyCode: "কোড কপি করুন",
            copyPassword: "পাসওয়ার্ড কপি করুন",
            copied: "কপি হয়েছে!",
            shareInstructions: "বন্ধুদের এই বিবরণ পাঠান যাতে তারা আপনার গ্রুপে যোগ দিতে পারে।"
        },
        authRequired: {
            title: "সাইন ইন করুন বা অতিথি হিসেবে চালিয়ে যান",
            description: "গ্রুপ রুমের জন্য কমপক্ষে একটি অতিথি লগইন প্রয়োজন। শুধুমাত্র একটি PikDB ব্যবহারকারীর নাম দিয়ে অতিথি হিসেবে চালিয়ে যান (50 MB শেয়ার) বা অসীম শেয়ারিংয়ের জন্য সম্পূর্ণ অ্যাকাউন্ট দিয়ে সাইন ইন করুন।",
            authButton: "প্রমাণীকরণের সাথে চালিয়ে যান",
            guestButton: "অতিথি হিসেবে চালিয়ে যান",
            redirecting: "পুনঃনির্দেশ করা হচ্ছে...",
            close: "পেছনে যান"
        },
        completeProfile: {
            title: "আপনার প্রোফাইল সম্পূর্ণ করুন",
            description: "গ্রুপ রুমের জন্য একটি ব্যবহারকারীর নাম বেছে নিন। অন্যরা আপনাকে এভাবে দেখবে।",
            nameLabel: "ব্যবহারকারীর নাম",
            namePlaceholder: "আপনার ব্যবহারকারীর নাম লিখুন",
            continue: "চালিয়ে যান",
            wait: "অনুগ্রহ করে অপেক্ষা করুন...",
        },
        groupBlocked: {
            title: "গ্রুপ অ্যাক্সেস সীমিত",
            description: "নীতি লঙ্ঘনের কারণে গ্রুপ রুমে আপনার অ্যাক্সেস সীমিত করা হয়েছে। আপনি যদি মনে করেন এটি একটি ভুল, অনুগ্রহ করে আমাদের সহায়তা দলের সাথে যোগাযোগ করুন।",
            contactSupport: "সহায়তায় যোগাযোগ করুন",
            goBack: "পেছনে যান"
        }
    },

    // গ্রুপ রুম কম্পোনেন্টের জন্য অতিরিক্ত স্ট্রিং
    extra: {
        groupsList: {
            codeCopied: "কোড কপি হয়েছে!",
            codeCopiedDesc: "গ্রুপ কোড ক্লিপবোর্ডে কপি করা হয়েছে।",
            groupCode: "গ্রুপ কোড"
        },
        groupUploader: {
            fileTooLarge: "ফাইল অনেক বড়",
            fileTooLargeDesc: "অনুগ্রহ করে 60MB এর কম একটি ছবি নির্বাচন করুন।",
            successTitle: "ছবি সফলভাবে আপলোড হয়েছে!",
            successDescription: "{name} গ্রুপের সাথে শেয়ার করা হয়েছে।",
            failedTitle: "আপলোড ব্যর্থ",
            failedDescription: "আপনার ছবি আপলোড করতে একটি ত্রুটি হয়েছে।"
        },
        imageUploader: {
            fileTooLarge: "ফাইল অনেক বড়",
            fileTooLargeDesc: "অনুগ্রহ করে 60MB এর কম একটি ছবি নির্বাচন করুন।",
            readyToSend: "পাঠানোর জন্য প্রস্তুত",
            clickToSelect: "শেয়ার করার জন্য ছবি নির্বাচন করতে ক্লিক করুন",
            uploaded: "আপলোড হয়েছে",
            uploading: "আপলোড হচ্ছে...",
            sendImage: "ছবি পাঠান",
            failedTitle: "আপলোড ব্যর্থ",
            failedDescription: "আপনার ছবি আপলোড করতে একটি ত্রুটি হয়েছে।"
        },
        imageModal: {
            units: ["বাইটস", "KB", "MB", "GB"],
            zeroBytes: "০ বাইটস"
        },
        groupImageList: {
            bytes: " বাইটস",
            you: "আপনি",
            image: "ছবি"
        },
        groupHeader: {
            namePlaceholder: "গ্রুপের নাম লিখুন",
            leave: "ছেড়ে দিন"
        },
        groupStats: {
            namePlaceholder: "গ্রুপের নাম লিখুন",
            created: "তৈরি হয়েছে",
            recently: "সম্প্রতি"
        },
        shareCode: {
            shareAccess: "অ্যাক্সেস শেয়ার করুন",
            title: "গ্রুপ অ্যাক্সেস শেয়ার করুন",
            description: "অন্যদের আপনার গ্রুপে যোগ দিতে দিতে গ্রুপ কোড শেয়ার করুন।",
            groupCode: "গ্রুপ কোড",
            copied: "ক্লিপবোর্ডে কপি হয়েছে!",
            tip: "টিপস:",
            tipText: "বন্ধুদের সাথে এই কোড শেয়ার করুন যাতে তারা যোগ দিতে পারে এবং একসাথে ছবি শেয়ার শুরু করতে পারে!"
        },
        joinGroup: {
            successTitle: "সফলভাবে গ্রুপে যোগ দিয়েছেন!",
            successDescription: "গ্রুপ রুমে আপনাকে স্বাগতম।",
            failedTitle: "গ্রুপে যোগ দিতে ব্যর্থ",
            failedDescription: "অবৈধ শংসাপত্র বা গ্রুপ পাওয়া যায়নি।",
            errorTitle: "ত্রুটি",
            errorDescription: "গ্রুপে যোগ দিতে ব্যর্থ। অনুগ্রহ করে আবার চেষ্টা করুন।"
        },
        createGroup: {
            tryAgain: "অনুগ্রহ করে আবার চেষ্টা করুন।",
            failedDescription: "গ্রুপ তৈরি করতে ব্যর্থ। অনুগ্রহ করে আবার চেষ্টা করুন।",
            copiedDescription: "গ্রুপ {type} ক্লিপবোর্ডে কপি করা হয়েছে।"
        }
    }
}

export const knGroup = {
    // ಮುಖ್ಯ ಗುಂಪು ಪುಟ
    main: {
        title: "ಖಾಸಗಿ ಗುಂಪುಗಳಲ್ಲಿ ಚಿತ್ರಗಳನ್ನು ಹಂಚಿಕೊಳ್ಳಿ",
        subtitle: "ಕೋಡ್ ಮತ್ತು ಪಾಸ್‌ವರ್ಡ್‌ನೊಂದಿಗೆ ಸುರಕ್ಷಿತ ಖಾಸಗಿ ಗುಂಪನ್ನು ರಚಿಸಿ, ನಂತರ ನಿಮ್ಮ ಸ್ನೇಹಿತರೊಂದಿಗೆ ಚಿತ್ರಗಳನ್ನು ಹಂಚಿಕೊಳ್ಳಿ.",
        welcome: "ಸ್ವಾಗತ,",
        loading: "ಲೋಡ್ ಆಗುತ್ತಿದೆ..."
    },

    // ಗುಂಪು ರಚನೆ/ಸೇರುವಿಕೆ ಕಾರ್ಡ್‌ಗಳು
    cards: {
        create: {
            title: "ಗುಂಪು ರಚಿಸಿ",
            description: "ಚಿತ್ರಗಳನ್ನು ಹಂಚಿಕೊಳ್ಳಲು ಹೊಸ ಸುರಕ್ಷಿತ ಗುಂಪನ್ನು ಪ್ರಾರಂಭಿಸಿ",
            button: "ಗುಂಪು ರಚಿಸಿ"
        },
        join: {
            title: "ಗುಂಪಿಗೆ ಸೇರಿ",
            description: "ಅಸ್ತಿತ್ವದಲ್ಲಿರುವ ಗುಂಪಿಗೆ ಸೇರಲು ಕೋಡ್ ಮತ್ತು ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಿ",
            button: "ಗುಂಪಿಗೆ ಸೇರಿ"
        }
    },

    // ನಿಮ್ಮ ಗುಂಪುಗಳು ವಿಭಾಗ
    groups: {
        title: "ನಿಮ್ಮ ಗುಂಪುಗಳು",
        subtitle: "ಚಿತ್ರಗಳನ್ನು ಹಂಚಿಕೊಳ್ಳುವುದನ್ನು ಮುಂದುವರಿಸಲು ಯಾವುದೇ ಗುಂಪಿನ ಮೇಲೆ ಕ್ಲಿಕ್ ಮಾಡಿ",
        noGroups: "ಇನ್ನೂ ಗುಂಪುಗಳಿಲ್ಲ. ಪ್ರಾರಂಭಿಸಲು ನಿಮ್ಮ ಮೊದಲ ಗುಂಪನ್ನು ರಚಿಸಿ ಅಥವಾ ಸೇರಿ.",
        groupRoom: "ಗುಂಪು ಕೊಠಡಿ",
        openChat: "ಚಾಟ್ ತೆರೆಯಿರಿ",
        remove: "ಗುಂಪು ತೆಗೆಯಿರಿ",
        removeConfirm: {
            title: "ಗುಂಪು ತೆಗೆಯಿರಿ",
            description: "ಈ ಗುಂಪನ್ನು ನಿಮ್ಮ ಪಟ್ಟಿಯಿಂದ ತೆಗೆಯಲು ನೀವು ಖಚಿತವಾಗಿ ಬಯಸುವಿರಾ? ಗುಂಪು ಕೋಡ್ ಮತ್ತು ಪಾಸ್‌ವರ್ಡ್ ಬಳಸಿ ನೀವು ನಂತರ ಮತ್ತೆ ಸೇರಬಹುದು.",
            cancel: "ರದ್ದುಮಾಡಿ",
            confirm: "ತೆಗೆಯಿರಿ"
        },
        removed: {
            title: "ಗುಂಪು ತೆಗೆಯಲಾಗಿದೆ",
            description: "ಗುಂಪನ್ನು ನಿಮ್ಮ ಪಟ್ಟಿಯಿಂದ ತೆಗೆಯಲಾಗಿದೆ."
        }
    },

    // ಗುಂಪು ಹೆಡರ್
    header: {
        members: "ಸದಸ್ಯರು",
        images: "ಚಿತ್ರಗಳು",
        upload: "ಅಪ್‌ಲೋಡ್",
        search: "ಚಿತ್ರಗಳು ಅಥವಾ ಬಳಕೆದಾರರನ್ನು ಹುಡುಕಿ...",
        groupDashboard: "ಗುಂಪು ಡ್ಯಾಶ್‌ಬೋರ್ಡ್"
    },

    // ಗುಂಪು ಡ್ಯಾಶ್‌ಬೋರ್ಡ್
    dashboard: {
        loadingGroup: "ಗುಂಪು ಲೋಡ್ ಆಗುತ್ತಿದೆ...",
        invalidGroup: "ಅಮಾನ್ಯ ಗುಂಪು ಅಥವಾ ಪ್ರವೇಶ ನಿರಾಕರಿಸಲಾಗಿದೆ",
        failedToLoad: "ಗುಂಪು ಲೋಡ್ ಮಾಡಲು ವಿಫಲವಾಗಿದೆ. ಮನೆಗೆ ಮರುನಿರ್ದೇಶಿಸಲಾಗುತ್ತಿದೆ...",
        noImages: "ಚಾಟ್‌ನಲ್ಲಿ ಹಂಚಿಕೊಂಡ ಚಿತ್ರಗಳು ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತವೆ"
    },

    // ಗ್ಯಾಲರಿ ವೀಕ್ಷಣೆ
    gallery: {
        searchPlaceholder: "ಚಿತ್ರಗಳು ಅಥವಾ ಬಳಕೆದಾರರನ್ನು ಹುಡುಕಿ...",
        noImagesMatch: "ನಿಮ್ಮ ಹುಡುಕಾಟಕ್ಕೆ ಹೊಂದಿಕೆಯಾಗುವ ಚಿತ್ರಗಳಿಲ್ಲ",
        viewModes: {
            grid: "ಗ್ರಿಡ್ ವೀಕ್ಷಣೆ",
            list: "ಪಟ್ಟಿ ವೀಕ್ಷಣೆ"
        }
    },

    // ಗುಂಪು ಮಾಹಿತಿ ಸೈಡ್‌ಬಾರ್
    info: {
        title: "ಗುಂಪು ಮಾಹಿತಿ",
        members: "ಸದಸ್ಯರು",
        groupCode: "ಗುಂಪು ಕೋಡ್",
        noMembers: "ಸದಸ್ಯರು ಕಂಡುಬಂದಿಲ್ಲ",
        joined: "ಸೇರಿದ್ದಾರೆ"
    },

    // ಕ್ರಿಯೆಗಳು
    actions: {
        create: "ರಚಿಸಿ",
        join: "ಸೇರಿ",
        cancel: "ರದ್ದುಮಾಡಿ",
        save: "ಉಳಿಸಿ",
        update: "ನವೀಕರಿಸಿ",
        delete: "ಅಳಿಸಿ",
        rename: "ಮರುಹೆಸರಿಸಿ",
        close: "ಮುಚ್ಚಿ",
        back: "ಹಿಂದೆ",
        download: "ಡೌನ್‌ಲೋಡ್"
    },

    // ಫೈಲ್ ಕಾರ್ಯಾಚರಣೆಗಳು
    file: {
        download: "ಡೌನ್‌ಲೋಡ್",
        view: "ವೀಕ್ಷಿಸಿ",
        delete: "ಅಳಿಸಿ",
        share: "ಹಂಚಿಕೊಳ್ಳಿ",
        size: "ಫೈಲ್ ಗಾತ್ರ",
        type: "ಪ್ರಕಾರ",
        uploadedBy: "ಅಪ್‌ಲೋಡ್ ಮಾಡಿದವರು"
    },

    // ಸ್ಥಿತಿ ಸಂದೇಶಗಳು
    status: {
        uploading: "ಅಪ್‌ಲೋಡ್ ಆಗುತ್ತಿದೆ...",
        updating: "ನವೀಕರಿಸಲಾಗುತ್ತಿದೆ...",
        loading: "ಲೋಡ್ ಆಗುತ್ತಿದೆ...",
        success: "ಯಶಸ್ವಿ",
        error: "ದೋಷ"
    },

    // ಮೋಡಲ್‌ಗಳು
    modals: {
        createGroup: {
            title: "ಹೊಸ ಗುಂಪು ರಚಿಸಿ",
            titleSuccess: "ಗುಂಪು ಯಶಸ್ವಿಯಾಗಿ ರಚಿಸಲಾಗಿದೆ!",
            description: "ಸ್ನೇಹಿತರೊಂದಿಗೆ ಚಿತ್ರಗಳನ್ನು ಹಂಚಿಕೊಳ್ಳಲು ಸುರಕ್ಷಿತ ಖಾಸಗಿ ಗುಂಪನ್ನು ರಚಿಸಿ.",
            descriptionSuccess: "ಇತರರು ನಿಮ್ಮ ಗುಂಪಿಗೆ ಸೇರಲು ಈ ರುಜುವಾತುಗಳನ್ನು ಹಂಚಿಕೊಳ್ಳಿ.",
            nameLabel: "ಗುಂಪಿನ ಹೆಸರು",
            namePlaceholder: "ಗುಂಪಿನ ಹೆಸರು ನಮೂದಿಸಿ",
            passwordLabel: "ಪಾಸ್‌ವರ್ಡ್",
            passwordPlaceholder: "ಗುಂಪಿನ ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಿ",
            creating: "ರಚಿಸಲಾಗುತ್ತಿದೆ...",
            create: "ಗುಂಪು ರಚಿಸಿ",
            successTitle: "ಗುಂಪು ಯಶಸ್ವಿಯಾಗಿ ರಚಿಸಲಾಗಿದೆ!",
            successDescription: "ಇತರರು ಸೇರಲು ಕೋಡ್ ಮತ್ತು ಪಾಸ್‌ವರ್ಡ್ ಹಂಚಿಕೊಳ್ಳಿ.",
            groupCode: "ಗುಂಪು ಕೋಡ್",
            password: "ಪಾಸ್‌ವರ್ಡ್",
            important: "ಮುಖ್ಯ:",
            shareNote: "ಗುಂಪಿಗೆ ಸೇರಲು ಕೋಡ್ ಮತ್ತು ಪಾಸ್‌ವರ್ಡ್ ಎರಡೂ ಅಗತ್ಯ. ನಿಮ್ಮ ಸ್ನೇಹಿತರೊಂದಿಗೆ ಎರಡನ್ನೂ ಹಂಚಿಕೊಳ್ಳಿ ಎಂದು ಖಚಿತಪಡಿಸಿ.",
            enterGroup: "ಗುಂಪಿಗೆ ಪ್ರವೇಶಿಸಿ",
            copied: "ಕಾಪಿ ಮಾಡಲಾಗಿದೆ!"
        },
        joinGroup: {
            title: "ಅಸ್ತಿತ್ವದಲ್ಲಿರುವ ಗುಂಪಿಗೆ ಸೇರಿ",
            description: "{username} ಎಂದು ಸೇರುತ್ತಿದ್ದೀರಿ. ಸೇರಲು ಗುಂಪು ಕೋಡ್ ಮತ್ತು ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಿ.",
            codeLabel: "ಗುಂಪು ಕೋಡ್",
            codePlaceholder: "6-ಅಕ್ಷರದ ಗುಂಪು ಕೋಡ್ ನಮೂದಿಸಿ",
            passwordLabel: "ಪಾಸ್‌ವರ್ಡ್",
            passwordPlaceholder: "ಗುಂಪಿನ ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಿ",
            cancel: "ರದ್ದುಮಾಡಿ",
            joining: "ಸೇರುತ್ತಿದ್ದೀರಿ...",
            join: "ಗುಂಪಿಗೆ ಸೇರಿ"
        },
        upload: {
            title: "ಗುಂಪಿಗೆ ಚಿತ್ರ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ",
            description: "ಗುಂಪಿನೊಂದಿಗೆ ಹಂಚಿಕೊಳ್ಳಲು ಚಿತ್ರಗಳನ್ನು ಆಯ್ಕೆಮಾಡಿ.",
            click: "ಚಿತ್ರವನ್ನು ಆಯ್ಕೆ ಮಾಡಲು ಕ್ಲಿಕ್ ಮಾಡಿ",
            tap: "ಚಿತ್ರವನ್ನು ಆಯ್ಕೆ ಮಾಡಲು ಟ್ಯಾಪ್ ಮಾಡಿ",
            format: "PNG, JPG, GIF 60MB ವರೆಗೆ",
            share: "{username} ಎಂದು ಹಂಚಿಕೊಳ್ಳಲಾಗುವುದು",
            uploaded: "ಅಪ್‌ಲೋಡ್ ಮಾಡಲಾಗಿದೆ",
            choose: "ಬೇರೆ ಆಯ್ಕೆಮಾಡಿ",
            change: "ಚಿತ್ರ ಬದಲಾಯಿಸಿ",
            uploading: "ಅಪ್‌ಲೋಡ್ ಆಗುತ್ತಿದೆ",
            upload: "ಚಿತ್ರಗಳನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ",
            shareImg: "ಚಿತ್ರ ಹಂಚಿಕೊಳ್ಳಿ",
            sharee: "ಹಂಚಿಕೊಳ್ಳಿ",
        },
        groupList: {
            noShared: "ಇನ್ನೂ ಚಿತ್ರಗಳನ್ನು ಹಂಚಿಕೊಂಡಿಲ್ಲ",
            noSharedDesc: "ಪ್ರಾರಂಭಿಸಲು ಚಿತ್ರವನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ",
            image: "ಚಿತ್ರ",
            user: "ಬಳಕೆದಾರ",
            date: "ದಿನಾಂಕ",
            size: "ಗಾತ್ರ",
            actions: "ಕ್ರಿಯೆಗಳು",
            shared: "ಹಂಚಿಕೊಂಡ ಚಿತ್ರಗಳು",
            list: "ಪಟ್ಟಿ",
            grid: "ಗ್ರಿಡ್",
        },
        image: {
            shared: "ಹಂಚಿಕೊಂಡವರು",
            download: "ಡೌನ್‌ಲೋಡ್",
        },
        share: {
            title: "ಗುಂಪು ಹಂಚಿಕೊಳ್ಳಿ",
            description: "ಇತರರು ಸೇರಲು ಈ ಗುಂಪು ಕೋಡ್ ಮತ್ತು ಪಾಸ್‌ವರ್ಡ್ ಹಂಚಿಕೊಳ್ಳಿ.",
            groupCode: "ಗುಂಪು ಕೋಡ್",
            password: "ಪಾಸ್‌ವರ್ಡ್",
            copyCode: "ಕೋಡ್ ಕಾಪಿ ಮಾಡಿ",
            copyPassword: "ಪಾಸ್‌ವರ್ಡ್ ಕಾಪಿ ಮಾಡಿ",
            copied: "ಕಾಪಿ ಮಾಡಲಾಗಿದೆ!",
            shareInstructions: "ನಿಮ್ಮ ಗುಂಪಿಗೆ ಸೇರಲು ಈ ವಿವರಗಳನ್ನು ಸ್ನೇಹಿತರಿಗೆ ಕಳುಹಿಸಿ."
        },
        authRequired: {
            title: "ಸೈನ್ ಇನ್ ಮಾಡಿ ಅಥವಾ ಅತಿಥಿಯಾಗಿ ಮುಂದುವರಿಸಿ",
            description: "ಗುಂಪು ಕೊಠಡಿಗಳಿಗೆ ಕನಿಷ್ಠ ಅತಿಥಿ ಲಾಗಿನ್ ಅಗತ್ಯವಿದೆ. PikDB ಬಳಕೆದಾರ ಹೆಸರಿನೊಂದಿಗೆ ಅತಿಥಿಯಾಗಿ ಮುಂದುವರಿಸಿ (50 MB ಹಂಚಿಕೆ) ಅಥವಾ ಅನಿಯಮಿತ ಹಂಚಿಕೆಗೆ ಪೂರ್ಣ ಖಾತೆಯೊಂದಿಗೆ ಸೈನ್ ಇನ್ ಮಾಡಿ.",
            authButton: "ದೃಢೀಕರಣದೊಂದಿಗೆ ಮುಂದುವರಿಸಿ",
            guestButton: "ಅತಿಥಿಯಾಗಿ ಮುಂದುವರಿಸಿ",
            redirecting: "ಮರುನಿರ್ದೇಶಿಸಲಾಗುತ್ತಿದೆ...",
            close: "ಹಿಂದೆ ಹೋಗಿ"
        },
        completeProfile: {
            title: "ನಿಮ್ಮ ಪ್ರೊಫೈಲ್ ಪೂರ್ಣಗೊಳಿಸಿ",
            description: "ಗುಂಪು ಕೊಠಡಿಗಾಗಿ ಬಳಕೆದಾರ ಹೆಸರನ್ನು ಆಯ್ಕೆಮಾಡಿ. ಇತರರು ನಿಮ್ಮನ್ನು ಹೀಗೆ ನೋಡುತ್ತಾರೆ.",
            nameLabel: "ಬಳಕೆದಾರ ಹೆಸರು",
            namePlaceholder: "ನಿಮ್ಮ ಬಳಕೆದಾರ ಹೆಸರು ನಮೂದಿಸಿ",
            continue: "ಮುಂದುವರಿಸಿ",
            wait: "ದಯವಿಟ್ಟು ನಿರೀಕ್ಷಿಸಿ...",
        },
        groupBlocked: {
            title: "ಗುಂಪು ಪ್ರವೇಶ ನಿರ್ಬಂಧಿಸಲಾಗಿದೆ",
            description: "ನೀತಿ ಉಲ್ಲಂಘನೆಯ ಕಾರಣ ಗುಂಪು ಕೊಠಡಿಗೆ ನಿಮ್ಮ ಪ್ರವೇಶವನ್ನು ನಿರ್ಬಂಧಿಸಲಾಗಿದೆ. ಇದು ತಪ್ಪು ಎಂದು ನೀವು ಭಾವಿಸಿದರೆ, ಮನವಿ ಮಾಡಲು ನಮ್ಮ ಬೆಂಬಲ ತಂಡವನ್ನು ಸಂಪರ್ಕಿಸಿ.",
            contactSupport: "ಬೆಂಬಲವನ್ನು ಸಂಪರ್ಕಿಸಿ",
            goBack: "ಹಿಂದೆ ಹೋಗಿ"
        }
    },

    // ಗುಂಪು ಕೊಠಡಿ ಘಟಕಗಳಿಗಾಗಿ ಹೆಚ್ಚುವರಿ ಸ್ಟ್ರಿಂಗ್‌ಗಳು
    extra: {
        groupsList: {
            codeCopied: "ಕೋಡ್ ಕಾಪಿ ಮಾಡಲಾಗಿದೆ!",
            codeCopiedDesc: "ಗುಂಪು ಕೋಡ್ ಕ್ಲಿಪ್‌ಬೋರ್ಡ್‌ಗೆ ಕಾಪಿ ಮಾಡಲಾಗಿದೆ.",
            groupCode: "ಗುಂಪು ಕೋಡ್"
        },
        groupUploader: {
            fileTooLarge: "ಫೈಲ್ ತುಂಬಾ ದೊಡ್ಡದಾಗಿದೆ",
            fileTooLargeDesc: "ದಯವಿಟ್ಟು 60MB ಗಿಂತ ಕಡಿಮೆ ಚಿತ್ರವನ್ನು ಆಯ್ಕೆಮಾಡಿ.",
            successTitle: "ಚಿತ್ರ ಯಶಸ್ವಿಯಾಗಿ ಅಪ್‌ಲೋಡ್ ಆಗಿದೆ!",
            successDescription: "{name} ಗುಂಪಿನೊಂದಿಗೆ ಹಂಚಿಕೊಳ್ಳಲಾಗಿದೆ.",
            failedTitle: "ಅಪ್‌ಲೋಡ್ ವಿಫಲವಾಗಿದೆ",
            failedDescription: "ನಿಮ್ಮ ಚಿತ್ರ ಅಪ್‌ಲೋಡ್ ಮಾಡುವಲ್ಲಿ ದೋಷ ಸಂಭವಿಸಿದೆ."
        },
        imageUploader: {
            fileTooLarge: "ಫೈಲ್ ತುಂಬಾ ದೊಡ್ಡದಾಗಿದೆ",
            fileTooLargeDesc: "ದಯವಿಟ್ಟು 60MB ಗಿಂತ ಕಡಿಮೆ ಚಿತ್ರವನ್ನು ಆಯ್ಕೆಮಾಡಿ.",
            readyToSend: "ಕಳುಹಿಸಲು ಸಿದ್ಧ",
            clickToSelect: "ಹಂಚಿಕೊಳ್ಳಲು ಚಿತ್ರವನ್ನು ಆಯ್ಕೆ ಮಾಡಲು ಕ್ಲಿಕ್ ಮಾಡಿ",
            uploaded: "ಅಪ್‌ಲೋಡ್ ಮಾಡಲಾಗಿದೆ",
            uploading: "ಅಪ್‌ಲೋಡ್ ಆಗುತ್ತಿದೆ...",
            sendImage: "ಚಿತ್ರ ಕಳುಹಿಸಿ",
            failedTitle: "ಅಪ್‌ಲೋಡ್ ವಿಫಲವಾಗಿದೆ",
            failedDescription: "ನಿಮ್ಮ ಚಿತ್ರ ಅಪ್‌ಲೋಡ್ ಮಾಡುವಲ್ಲಿ ದೋಷ ಸಂಭವಿಸಿದೆ."
        },
        imageModal: {
            units: ["ಬೈಟ್ಸ್", "KB", "MB", "GB"],
            zeroBytes: "0 ಬೈಟ್ಸ್"
        },
        groupImageList: {
            bytes: " ಬೈಟ್ಸ್",
            you: "ನೀವು",
            image: "ಚಿತ್ರ"
        },
        groupHeader: {
            namePlaceholder: "ಗುಂಪಿನ ಹೆಸರು ನಮೂದಿಸಿ",
            leave: "ಹೊರಡಿ"
        },
        groupStats: {
            namePlaceholder: "ಗುಂಪಿನ ಹೆಸರು ನಮೂದಿಸಿ",
            created: "ರಚಿಸಲಾಗಿದೆ",
            recently: "ಇತ್ತೀಚೆಗೆ"
        },
        shareCode: {
            shareAccess: "ಪ್ರವೇಶ ಹಂಚಿಕೊಳ್ಳಿ",
            title: "ಗುಂಪು ಪ್ರವೇಶ ಹಂಚಿಕೊಳ್ಳಿ",
            description: "ಇತರರು ನಿಮ್ಮ ಗುಂಪಿಗೆ ಸೇರಲು ಗುಂಪು ಕೋಡ್ ಹಂಚಿಕೊಳ್ಳಿ.",
            groupCode: "ಗುಂಪು ಕೋಡ್",
            copied: "ಕ್ಲಿಪ್‌ಬೋರ್ಡ್‌ಗೆ ಕಾಪಿ ಮಾಡಲಾಗಿದೆ!",
            tip: "ಸಲಹೆ:",
            tipText: "ಈ ಕೋಡ್ ಅನ್ನು ಸ್ನೇಹಿತರೊಂದಿಗೆ ಹಂಚಿಕೊಳ್ಳಿ ಅವರು ಸೇರಿ ಒಟ್ಟಿಗೆ ಚಿತ್ರಗಳನ್ನು ಹಂಚಿಕೊಳ್ಳಲು ಪ್ರಾರಂಭಿಸಬಹುದು!"
        },
        joinGroup: {
            successTitle: "ಗುಂಪಿಗೆ ಯಶಸ್ವಿಯಾಗಿ ಸೇರಿದ್ದೀರಿ!",
            successDescription: "ಗುಂಪು ಕೊಠಡಿಗೆ ಸ್ವಾಗತ.",
            failedTitle: "ಗುಂಪಿಗೆ ಸೇರಲು ವಿಫಲವಾಗಿದೆ",
            failedDescription: "ಅಮಾನ್ಯ ರುಜುವಾತುಗಳು ಅಥವಾ ಗುಂಪು ಕಂಡುಬಂದಿಲ್ಲ.",
            errorTitle: "ದೋಷ",
            errorDescription: "ಗುಂಪಿಗೆ ಸೇರಲು ವಿಫಲವಾಗಿದೆ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ."
        },
        createGroup: {
            tryAgain: "ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
            failedDescription: "ಗುಂಪು ರಚಿಸಲು ವಿಫಲವಾಗಿದೆ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
            copiedDescription: "ಗುಂಪು {type} ಕ್ಲಿಪ್‌ಬೋರ್ಡ್‌ಗೆ ಕಾಪಿ ಮಾಡಲಾಗಿದೆ."
        }
    }
}

export const trGroup = {
    // Ana grup sayfası
    main: {
        title: "Özel Gruplarda Görselleri Paylaşın",
        subtitle: "Kod ve şifre ile güvenli bir özel grup oluşturun, ardından arkadaşlarınızla görselleri paylaşın.",
        welcome: "Hoş geldiniz,",
        loading: "Yükleniyor..."
    },

    // Grup oluşturma/katılma kartları
    cards: {
        create: {
            title: "Grup Oluştur",
            description: "Görsel paylaşımı için yeni bir güvenli grup başlatın",
            button: "Grup Oluştur"
        },
        join: {
            title: "Gruba Katıl",
            description: "Mevcut bir gruba katılmak için kod ve şifre girin",
            button: "Gruba Katıl"
        }
    },

    // Gruplarınız bölümü
    groups: {
        title: "Gruplarınız",
        subtitle: "Görsel paylaşmaya devam etmek için herhangi bir gruba tıklayın",
        noGroups: "Henüz grup yok. Başlamak için ilk grubunuzu oluşturun veya katılın.",
        groupRoom: "Grup Odası",
        openChat: "Sohbeti Aç",
        remove: "Grubu Kaldır",
        removeConfirm: {
            title: "Grubu Kaldır",
            description: "Bu grubu listenizden kaldırmak istediğinizden emin misiniz? Grup kodu ve şifre kullanarak daha sonra her zaman yeniden katılabilirsiniz.",
            cancel: "İptal",
            confirm: "Kaldır"
        },
        removed: {
            title: "Grup kaldırıldı",
            description: "Grup listenizden kaldırıldı."
        }
    },

    // Grup başlığı
    header: {
        members: "üyeler",
        images: "görseller",
        upload: "Yükle",
        search: "Görsel veya kullanıcı ara...",
        groupDashboard: "Grup Panosu"
    },

    // Grup panosu
    dashboard: {
        loadingGroup: "Grup yükleniyor...",
        invalidGroup: "Geçersiz grup veya erişim reddedildi",
        failedToLoad: "Grup yüklenemedi. Ana sayfaya yönlendiriliyor...",
        noImages: "Sohbette paylaşılan görseller burada görünecek"
    },

    // Galeri görünümü
    gallery: {
        searchPlaceholder: "Görsel veya kullanıcı ara...",
        noImagesMatch: "Aramanıza uyan görsel bulunamadı",
        viewModes: {
            grid: "Izgara Görünümü",
            list: "Liste Görünümü"
        }
    },

    // Grup bilgi kenar çubuğu
    info: {
        title: "Grup Bilgileri",
        members: "Üyeler",
        groupCode: "Grup Kodu",
        noMembers: "Üye bulunamadı",
        joined: "Katıldı"
    },

    // İşlemler
    actions: {
        create: "Oluştur",
        join: "Katıl",
        cancel: "İptal",
        save: "Kaydet",
        update: "Güncelle",
        delete: "Sil",
        rename: "Yeniden Adlandır",
        close: "Kapat",
        back: "Geri",
        download: "İndir"
    },

    // Dosya işlemleri
    file: {
        download: "İndir",
        view: "Görüntüle",
        delete: "Sil",
        share: "Paylaş",
        size: "Dosya boyutu",
        type: "Tür",
        uploadedBy: "Yükleyen"
    },

    // Durum mesajları
    status: {
        uploading: "Yükleniyor...",
        updating: "Güncelleniyor...",
        loading: "Yükleniyor...",
        success: "Başarılı",
        error: "Hata"
    },

    // Modal pencereler
    modals: {
        createGroup: {
            title: "Yeni Grup Oluştur",
            titleSuccess: "Grup Başarıyla Oluşturuldu!",
            description: "Arkadaşlarla görsel paylaşmak için güvenli bir özel grup oluşturun.",
            descriptionSuccess: "Diğerlerinin grubunuza katılabilmesi için bu bilgileri paylaşın.",
            nameLabel: "Grup Adı",
            namePlaceholder: "Grup adını girin",
            passwordLabel: "Şifre",
            passwordPlaceholder: "Grup şifresini girin",
            creating: "Oluşturuluyor...",
            create: "Grup Oluştur",
            successTitle: "Grup başarıyla oluşturuldu!",
            successDescription: "Diğerlerinin katılabilmesi için kod ve şifreyi paylaşın.",
            groupCode: "Grup Kodu",
            password: "Şifre",
            important: "Önemli:",
            shareNote: "Gruba katılmak için hem kod hem de şifre gereklidir. İkisini de arkadaşlarınızla paylaştığınızdan emin olun.",
            enterGroup: "Gruba Gir",
            copied: "kopyalandı!"
        },
        joinGroup: {
            title: "Mevcut Gruba Katıl",
            description: "{username} olarak katılıyor. Katılmak için grup kodunu ve şifreyi girin.",
            codeLabel: "Grup Kodu",
            codePlaceholder: "6 haneli grup kodunu girin",
            passwordLabel: "Şifre",
            passwordPlaceholder: "Grup şifresini girin",
            cancel: "İptal",
            joining: "Katılıyor...",
            join: "Gruba Katıl"
        },
        upload: {
            title: "Gruba Görsel Yükle",
            description: "Grupla paylaşmak için görselleri seçin.",
            click: "Görsel seçmek için tıklayın",
            tap: "Görsel seçmek için dokunun",
            format: "PNG, JPG, GIF 60MB'a kadar",
            share: "{username} olarak paylaşılacak",
            uploaded: "yüklendi",
            choose: "Farklı Seç",
            change: "Görseli Değiştir",
            uploading: "Yükleniyor",
            upload: "Görselleri Yükle",
            shareImg: "Görseli Paylaş",
            sharee: "Paylaş",
        },
        groupList: {
            noShared: "Henüz görsel paylaşılmadı",
            noSharedDesc: "Başlamak için bir görsel yükleyin",
            image: "Görsel",
            user: "Kullanıcı",
            date: "Tarih",
            size: "Boyut",
            actions: "İşlemler",
            shared: "Paylaşılan Görseller",
            list: "Liste",
            grid: "Izgara",
        },
        image: {
            shared: "Paylaşan",
            download: "İndir",
        },
        share: {
            title: "Grubu Paylaş",
            description: "Diğerlerinin katılabilmesi için bu grup kodunu ve şifreyi paylaşın.",
            groupCode: "Grup Kodu",
            password: "Şifre",
            copyCode: "Kodu Kopyala",
            copyPassword: "Şifreyi Kopyala",
            copied: "Kopyalandı!",
            shareInstructions: "Gruplarınıza katılabilmeleri için bu bilgileri arkadaşlarınıza gönderin."
        },
        authRequired: {
            title: "Giriş yapın veya misafir olarak devam edin",
            description: "Grup odaları en az bir misafir girişi gerektirir. Sadece PikDB kullanıcı adıyla misafir olarak devam edin (50 MB paylaşımlı) veya sınırsız paylaşım için tam hesapla giriş yapın.",
            authButton: "Kimlik Doğrulama ile Devam Et",
            guestButton: "Misafir Olarak Devam Et",
            redirecting: "Yönlendiriliyor...",
            close: "Geri Dön"
        },
        completeProfile: {
            title: "Profilinizi tamamlayın",
            description: "Grup Odası için bir kullanıcı adı seçin. Diğerleri sizi böyle görecek.",
            nameLabel: "Kullanıcı adı",
            namePlaceholder: "Kullanıcı adınızı girin",
            continue: "Devam Et",
            wait: "Lütfen bekleyin...",
        },
        groupBlocked: {
            title: "Grup Erişimi Kısıtlandı",
            description: "Politika ihlali nedeniyle Grup Odasına erişiminiz kısıtlandı. Bunun bir hata olduğunu düşünüyorsanız, itiraz etmek için destek ekibimizle iletişime geçin.",
            contactSupport: "Desteğe Başvur",
            goBack: "Geri Dön"
        }
    },

    // Grup odası bileşenleri için ek metinler
    extra: {
        groupsList: {
            codeCopied: "Kod kopyalandı!",
            codeCopiedDesc: "Grup kodu panoya kopyalandı.",
            groupCode: "Grup Kodu"
        },
        groupUploader: {
            fileTooLarge: "Dosya çok büyük",
            fileTooLargeDesc: "Lütfen 60MB altı bir görsel seçin.",
            successTitle: "Görsel başarıyla yüklendi!",
            successDescription: "{name} grupla paylaşıldı.",
            failedTitle: "Yükleme başarısız",
            failedDescription: "Görseliniz yüklenirken bir hata oluştu."
        },
        imageUploader: {
            fileTooLarge: "Dosya çok büyük",
            fileTooLargeDesc: "Lütfen 60MB altı bir görsel seçin.",
            readyToSend: "Gönderilmeye hazır",
            clickToSelect: "Paylaşmak için görsel seçmek üzere tıklayın",
            uploaded: "yüklendi",
            uploading: "Yükleniyor...",
            sendImage: "Görseli Gönder",
            failedTitle: "Yükleme başarısız",
            failedDescription: "Görseliniz yüklenirken bir hata oluştu."
        },
        imageModal: {
            units: ["Bayt", "KB", "MB", "GB"],
            zeroBytes: "0 Bayt"
        },
        groupImageList: {
            bytes: " bayt",
            you: "Siz",
            image: "Görsel"
        },
        groupHeader: {
            namePlaceholder: "Grup adını girin",
            leave: "Ayrıl"
        },
        groupStats: {
            namePlaceholder: "Grup adını girin",
            created: "Oluşturuldu",
            recently: "yakın zamanda"
        },
        shareCode: {
            shareAccess: "Erişimi Paylaş",
            title: "Grup Erişimini Paylaş",
            description: "Diğerlerinin grubunuza katılabilmesi için grup kodunu paylaşın.",
            groupCode: "Grup Kodu",
            copied: "Panoya kopyalandı!",
            tip: "İpucu:",
            tipText: "Bu kodu arkadaşlarınızla paylaşın, böylece katılıp birlikte görsel paylaşmaya başlayabilirler!"
        },
        joinGroup: {
            successTitle: "Gruba başarıyla katıldınız!",
            successDescription: "Grup odasına hoş geldiniz.",
            failedTitle: "Gruba katılma başarısız",
            failedDescription: "Geçersiz bilgiler veya grup bulunamadı.",
            errorTitle: "Hata",
            errorDescription: "Gruba katılma başarısız. Lütfen tekrar deneyin."
        },
        createGroup: {
            tryAgain: "Lütfen tekrar deneyin.",
            failedDescription: "Grup oluşturma başarısız. Lütfen tekrar deneyin.",
            copiedDescription: "Grup {type} panoya kopyalandı."
        }
    }
}

export const idGroup = {
    // Halaman grup utama
    main: {
        title: "Bagikan Gambar di Grup Pribadi",
        subtitle: "Buat grup pribadi yang aman dengan kode dan kata sandi, lalu bagikan gambar dengan teman-teman Anda.",
        welcome: "Selamat datang,",
        loading: "Memuat..."
    },

    // Kartu buat/gabung grup
    cards: {
        create: {
            title: "Buat Grup",
            description: "Mulai grup aman baru untuk berbagi gambar",
            button: "Buat Grup"
        },
        join: {
            title: "Gabung Grup",
            description: "Masukkan kode dan kata sandi untuk bergabung ke grup yang ada",
            button: "Gabung Grup"
        }
    },

    // Bagian grup Anda
    groups: {
        title: "Grup Anda",
        subtitle: "Klik grup mana saja untuk melanjutkan berbagi gambar",
        noGroups: "Belum ada grup. Buat atau bergabung ke grup pertama Anda untuk memulai.",
        groupRoom: "Ruang Grup",
        openChat: "Buka Obrolan",
        remove: "Hapus Grup",
        removeConfirm: {
            title: "Hapus Grup",
            description: "Apakah Anda yakin ingin menghapus grup ini dari daftar Anda? Anda selalu bisa bergabung kembali nanti menggunakan kode grup dan kata sandi.",
            cancel: "Batal",
            confirm: "Hapus"
        },
        removed: {
            title: "Grup dihapus",
            description: "Grup telah dihapus dari daftar Anda."
        }
    },

    // Header grup
    header: {
        members: "anggota",
        images: "gambar",
        upload: "Unggah",
        search: "Cari gambar atau pengguna...",
        groupDashboard: "Dasbor Grup"
    },

    // Dasbor grup
    dashboard: {
        loadingGroup: "Memuat grup...",
        invalidGroup: "Grup tidak valid atau akses ditolak",
        failedToLoad: "Gagal memuat grup. Mengarahkan ke beranda...",
        noImages: "Gambar yang dibagikan di obrolan akan muncul di sini"
    },

    // Tampilan galeri
    gallery: {
        searchPlaceholder: "Cari gambar atau pengguna...",
        noImagesMatch: "Tidak ada gambar yang cocok dengan pencarian Anda",
        viewModes: {
            grid: "Tampilan Grid",
            list: "Tampilan Daftar"
        }
    },

    // Bilah samping info grup
    info: {
        title: "Info Grup",
        members: "Anggota",
        groupCode: "Kode Grup",
        noMembers: "Tidak ada anggota ditemukan",
        joined: "Bergabung"
    },

    // Tindakan
    actions: {
        create: "Buat",
        join: "Gabung",
        cancel: "Batal",
        save: "Simpan",
        update: "Perbarui",
        delete: "Hapus",
        rename: "Ganti Nama",
        close: "Tutup",
        back: "Kembali",
        download: "Unduh"
    },

    // Operasi file
    file: {
        download: "Unduh",
        view: "Lihat",
        delete: "Hapus",
        share: "Bagikan",
        size: "Ukuran file",
        type: "Tipe",
        uploadedBy: "Diunggah oleh"
    },

    // Pesan status
    status: {
        uploading: "Mengunggah...",
        updating: "Memperbarui...",
        loading: "Memuat...",
        success: "Berhasil",
        error: "Kesalahan"
    },

    // Modal
    modals: {
        createGroup: {
            title: "Buat Grup Baru",
            titleSuccess: "Grup Berhasil Dibuat!",
            description: "Buat grup pribadi yang aman untuk berbagi gambar dengan teman-teman.",
            descriptionSuccess: "Bagikan kredensial ini kepada orang lain agar mereka bisa bergabung ke grup Anda.",
            nameLabel: "Nama Grup",
            namePlaceholder: "Masukkan nama grup",
            passwordLabel: "Kata Sandi",
            passwordPlaceholder: "Masukkan kata sandi grup",
            creating: "Membuat...",
            create: "Buat Grup",
            successTitle: "Grup berhasil dibuat!",
            successDescription: "Bagikan kode dan kata sandi agar orang lain bisa bergabung.",
            groupCode: "Kode Grup",
            password: "Kata Sandi",
            important: "Penting:",
            shareNote: "Baik kode maupun kata sandi diperlukan untuk bergabung ke grup. Pastikan Anda membagikan keduanya kepada teman-teman Anda.",
            enterGroup: "Masuk Grup",
            copied: "disalin!"
        },
        joinGroup: {
            title: "Bergabung ke Grup yang Ada",
            description: "Bergabung sebagai {username}. Masukkan kode grup dan kata sandi untuk bergabung.",
            codeLabel: "Kode Grup",
            codePlaceholder: "Masukkan kode grup 6 karakter",
            passwordLabel: "Kata Sandi",
            passwordPlaceholder: "Masukkan kata sandi grup",
            cancel: "Batal",
            joining: "Bergabung...",
            join: "Gabung Grup"
        },
        upload: {
            title: "Unggah Gambar ke Grup",
            description: "Pilih gambar untuk dibagikan dengan grup.",
            click: "Klik untuk memilih gambar",
            tap: "Ketuk untuk memilih gambar",
            format: "PNG, JPG, GIF hingga 60MB",
            share: "Akan dibagikan sebagai {username}",
            uploaded: "diunggah",
            choose: "Pilih Lainnya",
            change: "Ganti Gambar",
            uploading: "Mengunggah",
            upload: "Unggah Gambar",
            shareImg: "Bagikan Gambar",
            sharee: "Bagikan",
        },
        groupList: {
            noShared: "Belum ada gambar yang dibagikan",
            noSharedDesc: "Unggah gambar untuk memulai",
            image: "Gambar",
            user: "Pengguna",
            date: "Tanggal",
            size: "Ukuran",
            actions: "Tindakan",
            shared: "Gambar yang Dibagikan",
            list: "Daftar",
            grid: "Grid",
        },
        image: {
            shared: "Dibagikan oleh",
            download: "Unduh",
        },
        share: {
            title: "Bagikan Grup",
            description: "Bagikan kode grup dan kata sandi ini agar orang lain bisa bergabung.",
            groupCode: "Kode Grup",
            password: "Kata Sandi",
            copyCode: "Salin Kode",
            copyPassword: "Salin Kata Sandi",
            copied: "Disalin!",
            shareInstructions: "Kirim detail ini ke teman-teman agar mereka bisa bergabung ke grup Anda."
        },
        authRequired: {
            title: "Masuk atau lanjutkan sebagai tamu",
            description: "Ruang grup memerlukan setidaknya login tamu. Lanjutkan sebagai tamu dengan nama pengguna PikDB saja (50 MB berbagi) atau masuk dengan akun lengkap untuk berbagi tanpa batas.",
            authButton: "Lanjutkan dengan Autentikasi",
            guestButton: "Lanjutkan sebagai Tamu",
            redirecting: "Mengarahkan...",
            close: "Kembali"
        },
        completeProfile: {
            title: "Lengkapi profil Anda",
            description: "Pilih nama pengguna untuk Ruang Grup. Beginilah orang lain akan melihat Anda.",
            nameLabel: "Nama pengguna",
            namePlaceholder: "Masukkan nama pengguna Anda",
            continue: "Lanjutkan",
            wait: "Harap tunggu...",
        },
        groupBlocked: {
            title: "Akses Grup Dibatasi",
            description: "Akses Anda ke Ruang Grup telah dibatasi karena pelanggaran kebijakan. Jika Anda yakin ini adalah kesalahan, silakan hubungi tim dukungan kami untuk mengajukan banding.",
            contactSupport: "Hubungi Dukungan",
            goBack: "Kembali"
        }
    },

    // String tambahan untuk komponen ruang grup
    extra: {
        groupsList: {
            codeCopied: "Kode disalin!",
            codeCopiedDesc: "Kode grup telah disalin ke papan klip.",
            groupCode: "Kode Grup"
        },
        groupUploader: {
            fileTooLarge: "File terlalu besar",
            fileTooLargeDesc: "Silakan pilih gambar di bawah 60MB.",
            successTitle: "Gambar berhasil diunggah!",
            successDescription: "{name} telah dibagikan ke grup.",
            failedTitle: "Gagal mengunggah",
            failedDescription: "Terjadi kesalahan saat mengunggah gambar Anda."
        },
        imageUploader: {
            fileTooLarge: "File terlalu besar",
            fileTooLargeDesc: "Silakan pilih gambar di bawah 60MB.",
            readyToSend: "Siap dikirim",
            clickToSelect: "Klik untuk memilih gambar yang akan dibagikan",
            uploaded: "diunggah",
            uploading: "Mengunggah...",
            sendImage: "Kirim Gambar",
            failedTitle: "Gagal mengunggah",
            failedDescription: "Terjadi kesalahan saat mengunggah gambar Anda."
        },
        imageModal: {
            units: ["Byte", "KB", "MB", "GB"],
            zeroBytes: "0 Byte"
        },
        groupImageList: {
            bytes: " byte",
            you: "Anda",
            image: "Gambar"
        },
        groupHeader: {
            namePlaceholder: "Masukkan nama grup",
            leave: "Keluar"
        },
        groupStats: {
            namePlaceholder: "Masukkan nama grup",
            created: "Dibuat",
            recently: "baru-baru ini"
        },
        shareCode: {
            shareAccess: "Bagikan Akses",
            title: "Bagikan Akses Grup",
            description: "Bagikan kode grup agar orang lain bisa bergabung ke grup Anda.",
            groupCode: "Kode Grup",
            copied: "Disalin ke papan klip!",
            tip: "Tips:",
            tipText: "Bagikan kode ini kepada teman-teman agar mereka bisa bergabung dan mulai berbagi gambar bersama!"
        },
        joinGroup: {
            successTitle: "Berhasil bergabung ke grup!",
            successDescription: "Selamat datang di ruang grup.",
            failedTitle: "Gagal bergabung ke grup",
            failedDescription: "Kredensial tidak valid atau grup tidak ditemukan.",
            errorTitle: "Kesalahan",
            errorDescription: "Gagal bergabung ke grup. Silakan coba lagi."
        },
        createGroup: {
            tryAgain: "Silakan coba lagi.",
            failedDescription: "Gagal membuat grup. Silakan coba lagi.",
            copiedDescription: "Grup {type} telah disalin ke papan klip."
        }
    }
}

export const taGroup = {
    // முக்கிய குழு பக்கம்
    main: {
        title: "தனிப்பட்ட குழுக்களில் படங்களைப் பகிருங்கள்",
        subtitle: "குறியீடு மற்றும் கடவுச்சொல்லுடன் பாதுகாப்பான தனிப்பட்ட குழுவை உருவாக்கி, உங்கள் நண்பர்களுடன் படங்களைப் பகிருங்கள்.",
        welcome: "வரவேற்கிறோம்,",
        loading: "ஏற்றுகிறது..."
    },

    // குழு உருவாக்கம்/சேருதல் அட்டைகள்
    cards: {
        create: {
            title: "குழுவை உருவாக்கு",
            description: "படங்களைப் பகிர்வதற்கான புதிய பாதுகாப்பான குழுவைத் தொடங்குங்கள்",
            button: "குழுவை உருவாக்கு"
        },
        join: {
            title: "குழுவில் சேரு",
            description: "ஏற்கனவே உள்ள குழுவில் சேர குறியீடு மற்றும் கடவுச்சொல்லை உள்ளிடவும்",
            button: "குழுவில் சேரு"
        }
    },

    // உங்கள் குழுக்கள் பிரிவு
    groups: {
        title: "உங்கள் குழுக்கள்",
        subtitle: "படங்களைப் பகிர்வதைத் தொடர எந்த குழுவையும் கிளிக் செய்யவும்",
        noGroups: "இன்னும் குழுக்கள் இல்லை. தொடங்க உங்கள் முதல் குழுவை உருவாக்கவும் அல்லது சேரவும்.",
        groupRoom: "குழு அறை",
        openChat: "அரட்டையைத் திற",
        remove: "குழுவை அகற்று",
        removeConfirm: {
            title: "குழுவை அகற்று",
            description: "இந்த குழுவை உங்கள் பட்டியலிலிருந்து அகற்ற விரும்புகிறீர்களா? குழு குறியீடு மற்றும் கடவுச்சொல்லைப் பயன்படுத்தி பின்னர் மீண்டும் சேரலாம்.",
            cancel: "ரத்துசெய்",
            confirm: "அகற்று"
        },
        removed: {
            title: "குழு அகற்றப்பட்டது",
            description: "குழு உங்கள் பட்டியலிலிருந்து அகற்றப்பட்டது."
        }
    },

    // குழு தலைப்பு
    header: {
        members: "உறுப்பினர்கள்",
        images: "படங்கள்",
        upload: "பதிவேற்று",
        search: "படங்கள் அல்லது பயனர்களைத் தேடுங்கள்...",
        groupDashboard: "குழு டாஷ்போர்டு"
    },

    // குழு டாஷ்போர்டு
    dashboard: {
        loadingGroup: "குழு ஏற்றுகிறது...",
        invalidGroup: "தவறான குழு அல்லது அணுகல் மறுக்கப்பட்டது",
        failedToLoad: "குழுவை ஏற்ற முடியவில்லை. முகப்புப்பக்கத்திற்கு திருப்பிவிடப்படுகிறது...",
        noImages: "அரட்டையில் பகிரப்பட்ட படங்கள் இங்கே தோன்றும்"
    },

    // கேலரி காட்சி
    gallery: {
        searchPlaceholder: "படங்கள் அல்லது பயனர்களைத் தேடுங்கள்...",
        noImagesMatch: "உங்கள் தேடலுடன் பொருந்தும் படங்கள் இல்லை",
        viewModes: {
            grid: "கிரிட் காட்சி",
            list: "பட்டியல் காட்சி"
        }
    },

    // குழு தகவல் பக்கப்பட்டி
    info: {
        title: "குழு தகவல்",
        members: "உறுப்பினர்கள்",
        groupCode: "குழு குறியீடு",
        noMembers: "உறுப்பினர்கள் கிடைக்கவில்லை",
        joined: "சேர்ந்தார்"
    },

    // செயல்கள்
    actions: {
        create: "உருவாக்கு",
        join: "சேரு",
        cancel: "ரத்துசெய்",
        save: "சேமி",
        update: "புதுப்பி",
        delete: "நீக்கு",
        rename: "மறுபெயரிடு",
        close: "மூடு",
        back: "பின்",
        download: "பதிவிறக்கு"
    },

    // கோப்பு செயல்பாடுகள்
    file: {
        download: "பதிவிறக்கு",
        view: "காண்க",
        delete: "நீக்கு",
        share: "பகிர்",
        size: "கோப்பு அளவு",
        type: "வகை",
        uploadedBy: "பதிவேற்றியவர்"
    },

    // நிலை செய்திகள்
    status: {
        uploading: "பதிவேற்றுகிறது...",
        updating: "புதுப்பிக்கிறது...",
        loading: "ஏற்றுகிறது...",
        success: "வெற்றி",
        error: "பிழை"
    },

    // மோடல்கள்
    modals: {
        createGroup: {
            title: "புதிய குழுவை உருவாக்கு",
            titleSuccess: "குழு வெற்றிகரமாக உருவாக்கப்பட்டது!",
            description: "நண்பர்களுடன் படங்களைப் பகிர்வதற்கான பாதுகாப்பான தனிப்பட்ட குழுவை உருவாக்குங்கள்.",
            descriptionSuccess: "மற்றவர்கள் உங்கள் குழுவில் சேர இந்த அங்கீகாரத்தைப் பகிருங்கள்.",
            nameLabel: "குழு பெயர்",
            namePlaceholder: "குழு பெயரை உள்ளிடவும்",
            passwordLabel: "கடவுச்சொல்",
            passwordPlaceholder: "குழு கடவுச்சொல்லை உள்ளிடவும்",
            creating: "உருவாக்குகிறது...",
            create: "குழுவை உருவாக்கு",
            successTitle: "குழு வெற்றிகரமாக உருவாக்கப்பட்டது!",
            successDescription: "மற்றவர்கள் சேர குறியீடு மற்றும் கடவுச்சொல்லைப் பகிருங்கள்.",
            groupCode: "குழு குறியீடு",
            password: "கடவுச்சொல்",
            important: "முக்கியம்:",
            shareNote: "குழுவில் சேர குறியீடும் கடவுச்சொல்லும் இரண்டும் தேவை. இரண்டையும் உங்கள் நண்பர்களுடன் பகிர்வதை உறுதி செய்யவும்.",
            enterGroup: "குழுவில் நுழை",
            copied: "நகலெடுக்கப்பட்டது!"
        },
        joinGroup: {
            title: "ஏற்கனவே உள்ள குழுவில் சேரு",
            description: "{username} ஆக சேருகிறது. சேர குழு குறியீடு மற்றும் கடவுச்சொல்லை உள்ளிடவும்.",
            codeLabel: "குழு குறியீடு",
            codePlaceholder: "6-எழுத்து குழு குறியீட்டை உள்ளிடவும்",
            passwordLabel: "கடவுச்சொல்",
            passwordPlaceholder: "குழு கடவுச்சொல்லை உள்ளிடவும்",
            cancel: "ரத்துசெய்",
            joining: "சேருகிறது...",
            join: "குழுவில் சேரு"
        },
        upload: {
            title: "குழுவில் படத்தைப் பதிவேற்று",
            description: "குழுவுடன் பகிர்வதற்கான படங்களைத் தேர்ந்தெடுக்கவும்.",
            click: "படத்தைத் தேர்ந்தெடுக்க கிளிக் செய்யவும்",
            tap: "படத்தைத் தேர்ந்தெடுக்க தட்டவும்",
            format: "PNG, JPG, GIF 60MB வரை",
            share: "{username} ஆக பகிரப்படும்",
            uploaded: "பதிவேற்றப்பட்டது",
            choose: "வேறு ஒன்றைத் தேர்வுசெய்",
            change: "படத்தை மாற்று",
            uploading: "பதிவேற்றுகிறது",
            upload: "படங்களைப் பதிவேற்று",
            shareImg: "படத்தைப் பகிர்",
            sharee: "பகிர்",
        },
        groupList: {
            noShared: "இன்னும் படங்கள் பகிரப்படவில்லை",
            noSharedDesc: "தொடங்க ஒரு படத்தைப் பதிவேற்றவும்",
            image: "படம்",
            user: "பயனர்",
            date: "தேதி",
            size: "அளவு",
            actions: "செயல்கள்",
            shared: "பகிரப்பட்ட படங்கள்",
            list: "பட்டியல்",
            grid: "கிரிட்",
        },
        image: {
            shared: "பகிர்ந்தவர்",
            download: "பதிவிறக்கு",
        },
        share: {
            title: "குழுவைப் பகிர்",
            description: "மற்றவர்கள் சேர இந்த குழு குறியீடு மற்றும் கடவுச்சொல்லைப் பகிருங்கள்.",
            groupCode: "குழு குறியீடு",
            password: "கடவுச்சொல்",
            copyCode: "குறியீட்டை நகலெடு",
            copyPassword: "கடவுச்சொல்லை நகலெடு",
            copied: "நகலெடுக்கப்பட்டது!",
            shareInstructions: "உங்கள் குழுவில் சேர இந்த விவரங்களை நண்பர்களுக்கு அனுப்புங்கள்."
        },
        authRequired: {
            title: "உள்நுழையவும் அல்லது விருந்தினராகத் தொடரவும்",
            description: "குழு அறைகளுக்கு குறைந்தபட்சம் விருந்தினர் உள்நுழைவு தேவை. PikDB பயனர்பெயருடன் விருந்தினராகத் தொடருங்கள் (50 MB பகிர்வு) அல்லது வரம்பற்ற பகிர்வுக்கு முழு கணக்குடன் உள்நுழையுங்கள்.",
            authButton: "அங்கீகாரத்துடன் தொடர்",
            guestButton: "விருந்தினராகத் தொடர்",
            redirecting: "திருப்பிவிடப்படுகிறது...",
            close: "பின்செல்"
        },
        completeProfile: {
            title: "உங்கள் சுயவிவரத்தை முழுமையாக்கு",
            description: "குழு அறைக்கு பயனர்பெயரைத் தேர்ந்தெடுக்கவும். மற்றவர்கள் உங்களை இப்படிப் பார்ப்பார்கள்.",
            nameLabel: "பயனர்பெயர்",
            namePlaceholder: "உங்கள் பயனர்பெயரை உள்ளிடவும்",
            continue: "தொடர்",
            wait: "காத்திருக்கவும்...",
        },
        groupBlocked: {
            title: "குழு அணுகல் கட்டுப்படுத்தப்பட்டது",
            description: "கொள்கை மீறல் காரணமாக குழு அறைக்கான உங்கள் அணுகல் கட்டுப்படுத்தப்பட்டது. இது தவறு என்று நீங்கள் நினைத்தால், மேல்முறையீடு செய்ய எங்கள் ஆதரவு குழுவை தொடர்பு கொள்ளவும்.",
            contactSupport: "ஆதரவை தொடர்பு கொள்",
            goBack: "பின்செல்"
        }
    },

    // குழு அறை கூறுகளுக்கான கூடுதல் சரங்கள்
    extra: {
        groupsList: {
            codeCopied: "குறியீடு நகலெடுக்கப்பட்டது!",
            codeCopiedDesc: "குழு குறியீடு கிளிப்ஃபோர்டுக்கு நகலெடுக்கப்பட்டது.",
            groupCode: "குழு குறியீடு"
        },
        groupUploader: {
            fileTooLarge: "கோப்பு மிகவும் பெரியது",
            fileTooLargeDesc: "60MB க்கு கீழ் உள்ள படத்தைத் தேர்ந்தெடுக்கவும்.",
            successTitle: "படம் வெற்றிகரமாக பதிவேற்றப்பட்டது!",
            successDescription: "{name} குழுவுடன் பகிரப்பட்டது.",
            failedTitle: "பதிவேற்றம் தோல்வி",
            failedDescription: "உங்கள் படத்தை பதிவேற்றும்போது பிழை ஏற்பட்டது."
        },
        imageUploader: {
            fileTooLarge: "கோப்பு மிகவும் பெரியது",
            fileTooLargeDesc: "60MB க்கு கீழ் உள்ள படத்தைத் தேர்ந்தெடுக்கவும்.",
            readyToSend: "அனுப்ப தயார்",
            clickToSelect: "பகிர்வதற்கான படத்தைத் தேர்ந்தெடுக்க கிளிக் செய்யவும்",
            uploaded: "பதிவேற்றப்பட்டது",
            uploading: "பதிவேற்றுகிறது...",
            sendImage: "படத்தை அனுப்பு",
            failedTitle: "பதிவேற்றம் தோல்வி",
            failedDescription: "உங்கள் படத்தை பதிவேற்றும்போது பிழை ஏற்பட்டது."
        },
        imageModal: {
            units: ["பைட்கள்", "KB", "MB", "GB"],
            zeroBytes: "0 பைட்கள்"
        },
        groupImageList: {
            bytes: " பைட்கள்",
            you: "நீங்கள்",
            image: "படம்"
        },
        groupHeader: {
            namePlaceholder: "குழு பெயரை உள்ளிடவும்",
            leave: "வெளியேறு"
        },
        groupStats: {
            namePlaceholder: "குழு பெயரை உள்ளிடவும்",
            created: "உருவாக்கப்பட்டது",
            recently: "சமீபத்தில்"
        },
        shareCode: {
            shareAccess: "அணுகலைப் பகிர்",
            title: "குழு அணுகலைப் பகிர்",
            description: "மற்றவர்கள் உங்கள் குழுவில் சேர குழு குறியீட்டைப் பகிருங்கள்.",
            groupCode: "குழு குறியீடு",
            copied: "கிளிப்ஃபோர்டுக்கு நகலெடுக்கப்பட்டது!",
            tip: "குறிப்பு:",
            tipText: "இந்த குறியீட்டை நண்பர்களுடன் பகிர்ந்து அவர்கள் சேர்ந்து ஒன்றாக படங்களைப் பகிர்ந்து தொடங்கலாம்!"
        },
        joinGroup: {
            successTitle: "குழுவில் வெற்றிகரமாக சேர்ந்தீர்கள்!",
            successDescription: "குழு அறைக்கு வரவேற்கிறோம்.",
            failedTitle: "குழுவில் சேர தோல்வி",
            failedDescription: "தவறான அங்கீகாரம் அல்லது குழு கிடைக்கவில்லை.",
            errorTitle: "பிழை",
            errorDescription: "குழுவில் சேர தோல்வி. மீண்டும் முயற்சிக்கவும்."
        },
        createGroup: {
            tryAgain: "மீண்டும் முயற்சிக்கவும்.",
            failedDescription: "குழுவை உருவாக்க தோல்வி. மீண்டும் முயற்சிக்கவும்.",
            copiedDescription: "குழு {type} கிளிப்ஃபோர்டுக்கு நகலெடுக்கப்பட்டது."
        }
    }
}

export const mrGroup = {
    // मुख्य गट पृष्ठ
    main: {
        title: "खाजगी गटांमध्ये प्रतिमा सामायिक करा",
        subtitle: "कोड आणि पासवर्डसह सुरक्षित खाजगी गट तयार करा, नंतर आपल्या मित्रांसह प्रतिमा सामायिक करा.",
        welcome: "स्वागत आहे,",
        loading: "लोड होत आहे..."
    },

    // गट तयार करा/सामील व्हा कार्ड्स
    cards: {
        create: {
            title: "गट तयार करा",
            description: "प्रतिमा सामायिक करण्यासाठी नवीन सुरक्षित गट सुरू करा",
            button: "गट तयार करा"
        },
        join: {
            title: "गटात सामील व्हा",
            description: "विद्यमान गटात सामील होण्यासाठी कोड आणि पासवर्ड प्रविष्ट करा",
            button: "गटात सामील व्हा"
        }
    },

    // आपले गट विभाग
    groups: {
        title: "आपले गट",
        subtitle: "प्रतिमा सामायिक करणे चालू ठेवण्यासाठी कोणत्याही गटावर क्लिक करा",
        noGroups: "अद्याप कोणतेही गट नाहीत. सुरू करण्यासाठी आपला पहिला गट तयार करा किंवा सामील व्हा.",
        groupRoom: "गट खोली",
        openChat: "चॅट उघडा",
        remove: "गट काढा",
        removeConfirm: {
            title: "गट काढा",
            description: "तुम्हाला हा गट तुमच्या सूचीमधून काढायचा आहे याची खात्री आहे? गट कोड आणि पासवर्ड वापरून तुम्ही नंतर पुन्हा सामील होऊ शकता.",
            cancel: "रद्द करा",
            confirm: "काढा"
        },
        removed: {
            title: "गट काढला",
            description: "गट तुमच्या सूचीमधून काढला गेला आहे."
        }
    },

    // गट हेडर
    header: {
        members: "सदस्य",
        images: "प्रतिमा",
        upload: "अपलोड",
        search: "प्रतिमा किंवा वापरकर्ते शोधा...",
        groupDashboard: "गट डॅशबोर्ड"
    },

    // गट डॅशबोर्ड
    dashboard: {
        loadingGroup: "गट लोड होत आहे...",
        invalidGroup: "अवैध गट किंवा प्रवेश नाकारला",
        failedToLoad: "गट लोड करण्यात अपयशी. होमकडे पुनर्निर्देशित होत आहे...",
        noImages: "चॅटमध्ये सामायिक केलेल्या प्रतिमा येथे दिसतील"
    },

    // गॅलरी दृश्य
    gallery: {
        searchPlaceholder: "प्रतिमा किंवा वापरकर्ते शोधा...",
        noImagesMatch: "तुमच्या शोधाशी जुळणाऱ्या कोणत्याही प्रतिमा नाहीत",
        viewModes: {
            grid: "ग्रिड दृश्य",
            list: "सूची दृश्य"
        }
    },

    // गट माहिती साइडबार
    info: {
        title: "गट माहिती",
        members: "सदस्य",
        groupCode: "गट कोड",
        noMembers: "कोणतेही सदस्य सापडले नाहीत",
        joined: "सामील झाले"
    },

    // क्रिया
    actions: {
        create: "तयार करा",
        join: "सामील व्हा",
        cancel: "रद्द करा",
        save: "जतन करा",
        update: "अपडेट करा",
        delete: "हटवा",
        rename: "नाव बदला",
        close: "बंद करा",
        back: "मागे",
        download: "डाउनलोड"
    },

    // फाइल ऑपरेशन्स
    file: {
        download: "डाउनलोड",
        view: "पहा",
        delete: "हटवा",
        share: "सामायिक करा",
        size: "फाइल आकार",
        type: "प्रकार",
        uploadedBy: "अपलोड केलेले"
    },

    // स्थिती संदेश
    status: {
        uploading: "अपलोड होत आहे...",
        updating: "अपडेट होत आहे...",
        loading: "लोड होत आहे...",
        success: "यशस्वी",
        error: "त्रुटी"
    },

    // मोडल्स
    modals: {
        createGroup: {
            title: "नवीन गट तयार करा",
            titleSuccess: "गट यशस्वीरित्या तयार झाला!",
            description: "मित्रांसह प्रतिमा सामायिक करण्यासाठी सुरक्षित खाजगी गट तयार करा.",
            descriptionSuccess: "इतरांना तुमच्या गटात सामील होण्यासाठी हे क्रेडेन्शियल्स सामायिक करा.",
            nameLabel: "गटाचे नाव",
            namePlaceholder: "गटाचे नाव प्रविष्ट करा",
            passwordLabel: "पासवर्ड",
            passwordPlaceholder: "गटाचा पासवर्ड प्रविष्ट करा",
            creating: "तयार होत आहे...",
            create: "गट तयार करा",
            successTitle: "गट यशस्वीरित्या तयार झाला!",
            successDescription: "इतरांना सामील होण्यासाठी कोड आणि पासवर्ड सामायिक करा.",
            groupCode: "गट कोड",
            password: "पासवर्ड",
            important: "महत्त्वाचे:",
            shareNote: "गटात सामील होण्यासाठी कोड आणि पासवर्ड दोन्ही आवश्यक आहेत. दोन्ही तुमच्या मित्रांसह सामायिक करणे सुनिश्चित करा.",
            enterGroup: "गटात प्रवेश करा",
            copied: "कॉपी केले!"
        },
        joinGroup: {
            title: "विद्यमान गटात सामील व्हा",
            description: "{username} म्हणून सामील होत आहे. सामील होण्यासाठी गट कोड आणि पासवर्ड प्रविष्ट करा.",
            codeLabel: "गट कोड",
            codePlaceholder: "6-अक्षरी गट कोड प्रविष्ट करा",
            passwordLabel: "पासवर्ड",
            passwordPlaceholder: "गटाचा पासवर्ड प्रविष्ट करा",
            cancel: "रद्द करा",
            joining: "सामील होत आहे...",
            join: "गटात सामील व्हा"
        },
        upload: {
            title: "गटात प्रतिमा अपलोड करा",
            description: "गटासह सामायिक करण्यासाठी प्रतिमा निवडा.",
            click: "प्रतिमा निवडण्यासाठी क्लिक करा",
            tap: "प्रतिमा निवडण्यासाठी टॅप करा",
            format: "PNG, JPG, GIF 60MB पर्यंत",
            share: "{username} म्हणून सामायिक केले जाईल",
            uploaded: "अपलोड केले",
            choose: "वेगळे निवडा",
            change: "प्रतिमा बदला",
            uploading: "अपलोड होत आहे",
            upload: "प्रतिमा अपलोड करा",
            shareImg: "प्रतिमा सामायिक करा",
            sharee: "सामायिक करा",
        },
        groupList: {
            noShared: "अद्याप कोणत्याही प्रतिमा सामायिक केलेल्या नाहीत",
            noSharedDesc: "सुरू करण्यासाठी प्रतिमा अपलोड करा",
            image: "प्रतिमा",
            user: "वापरकर्ता",
            date: "तारीख",
            size: "आकार",
            actions: "क्रिया",
            shared: "सामायिक केलेल्या प्रतिमा",
            list: "सूची",
            grid: "ग्रिड",
        },
        image: {
            shared: "सामायिक केलेले",
            download: "डाउनलोड",
        },
        share: {
            title: "गट सामायिक करा",
            description: "इतरांना सामील होण्यासाठी हा गट कोड आणि पासवर्ड सामायिक करा.",
            groupCode: "गट कोड",
            password: "पासवर्ड",
            copyCode: "कोड कॉपी करा",
            copyPassword: "पासवर्ड कॉपी करा",
            copied: "कॉपी केले!",
            shareInstructions: "तुमच्या गटात सामील होण्यासाठी हे तपशील मित्रांना पाठवा."
        },
        authRequired: {
            title: "साइन इन करा किंवा अतिथी म्हणून चालू ठेवा",
            description: "गट खोल्यांना किमान अतिथी लॉगिन आवश्यक आहे. फक्त PikDB वापरकर्तानावासह अतिथी म्हणून चालू ठेवा (50 MB सामायिक) किंवा अमर्याद सामायिकरणासाठी पूर्ण खात्याने साइन इन करा.",
            authButton: "प्रमाणीकरणासह चालू ठेवा",
            guestButton: "अतिथी म्हणून चालू ठेवा",
            redirecting: "पुनर्निर्देशित होत आहे...",
            close: "मागे जा"
        },
        completeProfile: {
            title: "तुमची प्रोफाइल पूर्ण करा",
            description: "गट खोलीसाठी वापरकर्तानाव निवडा. इतर तुम्हाला असे पाहतील.",
            nameLabel: "वापरकर्तानाव",
            namePlaceholder: "तुमचे वापरकर्तानाव प्रविष्ट करा",
            continue: "चालू ठेवा",
            wait: "कृपया प्रतीक्षा करा...",
        },
        groupBlocked: {
            title: "गट प्रवेश प्रतिबंधित",
            description: "धोरण उल्लंघनामुळे गट खोलीत तुमचा प्रवेश प्रतिबंधित केला गेला आहे. तुम्हाला वाटत असेल की ही चूक आहे, अपील करण्यासाठी आमच्या सहाय्य संघाशी संपर्क साधा.",
            contactSupport: "सहाय्याशी संपर्क साधा",
            goBack: "मागे जा"
        }
    },

    // गट खोली घटकांसाठी अतिरिक्त स्ट्रिंग्स
    extra: {
        groupsList: {
            codeCopied: "कोड कॉपी केला!",
            codeCopiedDesc: "गट कोड क्लिपबोर्डवर कॉपी केला गेला आहे.",
            groupCode: "गट कोड"
        },
        groupUploader: {
            fileTooLarge: "फाइल खूप मोठी आहे",
            fileTooLargeDesc: "कृपया 60MB पेक्षा कमी आकाराची प्रतिमा निवडा.",
            successTitle: "प्रतिमा यशस्वीरित्या अपलोड झाली!",
            successDescription: "{name} गटासह सामायिक केले गेले आहे.",
            failedTitle: "अपलोड अयशस्वी",
            failedDescription: "तुमची प्रतिमा अपलोड करताना त्रुटी आली."
        },
        imageUploader: {
            fileTooLarge: "फाइल खूप मोठी आहे",
            fileTooLargeDesc: "कृपया 60MB पेक्षा कमी आकाराची प्रतिमा निवडा.",
            readyToSend: "पाठवण्यासाठी तयार",
            clickToSelect: "सामायिक करण्यासाठी प्रतिमा निवडण्यासाठी क्लिक करा",
            uploaded: "अपलोड केले",
            uploading: "अपलोड होत आहे...",
            sendImage: "प्रतिमा पाठवा",
            failedTitle: "अपलोड अयशस्वी",
            failedDescription: "तुमची प्रतिमा अपलोड करताना त्रुटी आली."
        },
        imageModal: {
            units: ["बाइट्स", "KB", "MB", "GB"],
            zeroBytes: "0 बाइट्स"
        },
        groupImageList: {
            bytes: " बाइट्स",
            you: "तुम्ही",
            image: "प्रतिमा"
        },
        groupHeader: {
            namePlaceholder: "गटाचे नाव प्रविष्ट करा",
            leave: "बाहेर पडा"
        },
        groupStats: {
            namePlaceholder: "गटाचे नाव प्रविष्ट करा",
            created: "तयार केले",
            recently: "अलीकडे"
        },
        shareCode: {
            shareAccess: "प्रवेश सामायिक करा",
            title: "गट प्रवेश सामायिक करा",
            description: "इतरांना तुमच्या गटात सामील होण्यासाठी गट कोड सामायिक करा.",
            groupCode: "गट कोड",
            copied: "क्लिपबोर्डवर कॉपी केले!",
            tip: "टीप:",
            tipText: "हा कोड मित्रांसह सामायिक करा जेणेकरून ते सामील होऊन एकत्र प्रतिमा सामायिक करू शकतील!"
        },
        joinGroup: {
            successTitle: "गटात यशस्वीरित्या सामील झालात!",
            successDescription: "गट खोलीत आपले स्वागत आहे.",
            failedTitle: "गटात सामील होण्यात अयशस्वी",
            failedDescription: "अवैध क्रेडेन्शियल्स किंवा गट सापडला नाही.",
            errorTitle: "त्रुटी",
            errorDescription: "गटात सामील होण्यात अयशस्वी. कृपया पुन्हा प्रयत्न करा."
        },
        createGroup: {
            tryAgain: "कृपया पुन्हा प्रयत्न करा.",
            failedDescription: "गट तयार करण्यात अयशस्वी. कृपया पुन्हा प्रयत्न करा.",
            copiedDescription: "गट {type} क्लिपबोर्डवर कॉपी केला गेला आहे."
        }
    }
}

export const teGroup = {
    // ప్రధాన గ్రూపు పేజీ
    main: {
        title: "ప్రైవేటు గ్రూపులలో చిత్రాలను పంచుకోండి",
        subtitle: "కోడ్ మరియు పాస్‌వర్డ్‌తో సురక్షిత ప్రైవేటు గ్రూపును సృష్టించి, మీ స్నేహితులతో చిత్రాలను పంచుకోండి.",
        welcome: "స్వాగతం,",
        loading: "లోడ్ అవుతోంది..."
    },

    // గ్రూపు సృష్టి/చేరే కార్డులు
    cards: {
        create: {
            title: "గ్రూపు సృష్టించండి",
            description: "చిత్రాలను పంచుకోవడానికి కొత్త సురక్షిత గ్రూపును ప్రారంభించండి",
            button: "గ్రూపు సృష్టించండి"
        },
        join: {
            title: "గ్రూపులో చేరండి",
            description: "ఉన్న గ్రూపులో చేరడానికి కోడ్ మరియు పాస్‌వర్డ్ నమోదు చేయండి",
            button: "గ్రూపులో చేరండి"
        }
    },

    // మీ గ్రూపులు విభాగం
    groups: {
        title: "మీ గ్రూపులు",
        subtitle: "చిత్రాలను పంచుకోవడం కొనసాగించడానికి ఏదైనా గ్రూపుపై క్లిక్ చేయండి",
        noGroups: "ఇంకా గ్రూపులు లేవు. ప్రారంభించడానికి మీ మొదటి గ్రూపును సృష్టించండి లేదా చేరండి.",
        groupRoom: "గ్రూపు గది",
        openChat: "చాట్ తెరవండి",
        remove: "గ్రూపు తీసివేయండి",
        removeConfirm: {
            title: "గ్రూపు తీసివేయండి",
            description: "ఈ గ్రూపును మీ జాబితా నుండి తీసివేయాలనుకుంటున్నారా? గ్రూపు కోడ్ మరియు పాస్‌వర్డ్ ఉపయోగించి మీరు ఎప్పుడైనా తిరిగి చేరవచ్చు.",
            cancel: "రద్దు చేయి",
            confirm: "తీసివేయి"
        },
        removed: {
            title: "గ్రూపు తీసివేయబడింది",
            description: "గ్రూపు మీ జాబితా నుండి తీసివేయబడింది."
        }
    },

    // గ్రూపు హెడర్
    header: {
        members: "సభ్యులు",
        images: "చిత్రాలు",
        upload: "అప్‌లోడ్",
        search: "చిత్రాలు లేదా వినియోగదారులను వెతకండి...",
        groupDashboard: "గ్రూపు డాష్‌బోర్డ్"
    },

    // గ్రూపు డాష్‌బోర్డ్
    dashboard: {
        loadingGroup: "గ్రూపు లోడ్ అవుతోంది...",
        invalidGroup: "చెల్లని గ్రూపు లేదా యాక్సెస్ నిరాకరించబడింది",
        failedToLoad: "గ్రూపు లోడ్ చేయడంలో విఫలమైంది. హోమ్‌కు దారి మళ్ళించబడుతోంది...",
        noImages: "చాట్‌లో పంచుకున్న చిత్రాలు ఇక్కడ కనిపిస్తాయి"
    },

    // గ్యాలరీ వీక్షణ
    gallery: {
        searchPlaceholder: "చిత్రాలు లేదా వినియోగదారులను వెతకండి...",
        noImagesMatch: "మీ వెతుకులాటకు సరిపోలే చిత్రాలు లేవు",
        viewModes: {
            grid: "గ్రిడ్ వీక్షణ",
            list: "జాబితా వీక్షణ"
        }
    },

    // గ్రూపు సమాచార సైడ్‌బార్
    info: {
        title: "గ్రూపు సమాచారం",
        members: "సభ్యులు",
        groupCode: "గ్రూపు కోడ్",
        noMembers: "సభ్యులు కనబడలేదు",
        joined: "చేరారు"
    },

    // చర్యలు
    actions: {
        create: "సృష్టించు",
        join: "చేరు",
        cancel: "రద్దు చేయి",
        save: "సేవ్ చేయి",
        update: "నవీకరించు",
        delete: "తొలగించు",
        rename: "పేరు మార్చు",
        close: "మూసివేయి",
        back: "వెనుకకు",
        download: "డౌన్‌లోడ్"
    },

    // ఫైల్ కార్యకలాపాలు
    file: {
        download: "డౌన్‌లోడ్",
        view: "చూడు",
        delete: "తొలగించు",
        share: "పంచుకో",
        size: "ఫైల్ పరిమాణం",
        type: "రకం",
        uploadedBy: "అప్‌లోడ్ చేసినవారు"
    },

    // స్థితి సందేశాలు
    status: {
        uploading: "అప్‌లోడ్ అవుతోంది...",
        updating: "నవీకరించబడుతోంది...",
        loading: "లోడ్ అవుతోంది...",
        success: "విజయం",
        error: "లోపం"
    },

    // మోడల్స్
    modals: {
        createGroup: {
            title: "కొత్త గ్రూపు సృష్టించండి",
            titleSuccess: "గ్రూపు విజయవంతంగా సృష్టించబడింది!",
            description: "స్నేహితులతో చిత్రాలను పంచుకోవడానికి సురక్షిత ప్రైవేటు గ్రూపును సృష్టించండి.",
            descriptionSuccess: "ఇతరులు మీ గ్రూపులో చేరడానికి ఈ రుజువులను పంచుకోండి.",
            nameLabel: "గ్రూపు పేరు",
            namePlaceholder: "గ్రూపు పేరు నమోదు చేయండి",
            passwordLabel: "పాస్‌వర్డ్",
            passwordPlaceholder: "గ్రూపు పాస్‌వర్డ్ నమోదు చేయండి",
            creating: "సృష్టిస్తోంది...",
            create: "గ్రూపు సృష్టించండి",
            successTitle: "గ్రూపు విజయవంతంగా సృష్టించబడింది!",
            successDescription: "ఇతరులు చేరడానికి కోడ్ మరియు పాస్‌వర్డ్ పంచుకోండి.",
            groupCode: "గ్రూపు కోడ్",
            password: "పాస్‌వర్డ్",
            important: "ముఖ్యం:",
            shareNote: "గ్రూపులో చేరడానికి కోడ్ మరియు పాస్‌వర్డ్ రెండూ అవసరం. రెండింటినీ మీ స్నేహితులతో పంచుకోవడం నిర్ధారించుకోండి.",
            enterGroup: "గ్రూపులోకి ప్రవేశించండి",
            copied: "కాపీ చేయబడింది!"
        },
        joinGroup: {
            title: "ఉన్న గ్రూపులో చేరండి",
            description: "{username} గా చేరుతోంది. చేరడానికి గ్రూపు కోడ్ మరియు పాస్‌వర్డ్ నమోదు చేయండి.",
            codeLabel: "గ్రూపు కోడ్",
            codePlaceholder: "6-అక్షరాల గ్రూపు కోడ్ నమోదు చేయండి",
            passwordLabel: "పాస్‌వర్డ్",
            passwordPlaceholder: "గ్రూపు పాస్‌వర్డ్ నమోదు చేయండి",
            cancel: "రద్దు చేయి",
            joining: "చేరుతోంది...",
            join: "గ్రూపులో చేరండి"
        },
        upload: {
            title: "గ్రూపుకు చిత్రాన్ని అప్‌లోడ్ చేయండి",
            description: "గ్రూపుతో పంచుకోవడానికి చిత్రాలను ఎంచుకోండి.",
            click: "చిత్రాన్ని ఎంచుకోవడానికి క్లిక్ చేయండి",
            tap: "చిత్రాన్ని ఎంచుకోవడానికి ట్యాప్ చేయండి",
            format: "PNG, JPG, GIF 60MB వరకు",
            share: "{username} గా పంచుకోబడుతుంది",
            uploaded: "అప్‌లోడ్ చేయబడింది",
            choose: "వేరే దాన్ని ఎంచుకోండి",
            change: "చిత్రాన్ని మార్చండి",
            uploading: "అప్‌లోడ్ అవుతోంది",
            upload: "చిత్రాలను అప్‌లోడ్ చేయండి",
            shareImg: "చిత్రాన్ని పంచుకోండి",
            sharee: "పంచుకో",
        },
        groupList: {
            noShared: "ఇంకా చిత్రాలు పంచుకోబడలేదు",
            noSharedDesc: "ప్రారంభించడానికి చిత్రాన్ని అప్‌లోడ్ చేయండి",
            image: "చిత్రం",
            user: "వినియోగదారు",
            date: "తేదీ",
            size: "పరిమాణం",
            actions: "చర్యలు",
            shared: "పంచుకోబడిన చిత్రాలు",
            list: "జాబితా",
            grid: "గ్రిడ్",
        },
        image: {
            shared: "పంచుకున్నవారు",
            download: "డౌన్‌లోడ్",
        },
        share: {
            title: "గ్రూపును పంచుకోండి",
            description: "ఇతరులు చేరడానికి ఈ గ్రూపు కోడ్ మరియు పాస్‌వర్డ్ పంచుకోండి.",
            groupCode: "గ్రూపు కోడ్",
            password: "పాస్‌వర్డ్",
            copyCode: "కోడ్ కాపీ చేయండి",
            copyPassword: "పాస్‌వర్డ్ కాపీ చేయండి",
            copied: "కాపీ చేయబడింది!",
            shareInstructions: "మీ గ్రూపులో చేరడానికి ఈ వివరాలను స్నేహితులకు పంపండి."
        },
        authRequired: {
            title: "సైన్ ఇన్ చేయండి లేదా అతిథిగా కొనసాగండి",
            description: "గ్రూపు గదులకు కనీసం అతిథి లాగిన్ అవసరం. PikDB వినియోగదారు పేరుతో అతిథిగా కొనసాగండి (50 MB పంచుకున్నారు) లేదా అపరిమిత పంచుకోవడానికి పూర్తి ఖాతాతో సైన్ ఇన్ చేయండి.",
            authButton: "ధృవీకరణతో కొనసాగండి",
            guestButton: "అతిథిగా కొనసాగండి",
            redirecting: "దారి మళ్ళించబడుతోంది...",
            close: "వెనక్కి వెళ్ళండి"
        },
        completeProfile: {
            title: "మీ ప్రొఫైల్ పూర్తి చేయండి",
            description: "గ్రూపు గది కోసం వినియోగదారు పేరు ఎంచుకోండి. ఇతరులు మిమ్మల్ని ఇలా చూస్తారు.",
            nameLabel: "వినియోగదారు పేరు",
            namePlaceholder: "మీ వినియోగదారు పేరు నమోదు చేయండి",
            continue: "కొనసాగించండి",
            wait: "దయచేసి వేచి ఉండండి...",
        },
        groupBlocked: {
            title: "గ్రూపు యాక్సెస్ పరిమితం చేయబడింది",
            description: "విధాన ఉల్లంఘన కారణంగా గ్రూపు గదికి మీ యాక్సెస్ పరిమితం చేయబడింది. ఇది పొరపాటు అని మీరు భావిస్తే, అప్పీల్ చేయడానికి మా మద్దతు బృందాన్ని సంప్రదించండి.",
            contactSupport: "మద్దతును సంప్రదించండి",
            goBack: "వెనక్కి వెళ్ళండి"
        }
    },

    // గ్రూపు గది భాగాల కోసం అదనపు స్ట్రింగ్స్
    extra: {
        groupsList: {
            codeCopied: "కోడ్ కాపీ చేయబడింది!",
            codeCopiedDesc: "గ్రూపు కోడ్ క్లిప్‌బోర్డ్‌కు కాపీ చేయబడింది.",
            groupCode: "గ్రూపు కోడ్"
        },
        groupUploader: {
            fileTooLarge: "ఫైల్ చాలా పెద్దది",
            fileTooLargeDesc: "దయచేసి 60MB కంటే తక్కువ చిత్రాన్ని ఎంచుకోండి.",
            successTitle: "చిత్రం విజయవంతంగా అప్‌లోడ్ చేయబడింది!",
            successDescription: "{name} గ్రూపుతో పంచుకోబడింది.",
            failedTitle: "అప్‌లోడ్ విఫలమైంది",
            failedDescription: "మీ చిత్రాన్ని అప్‌లోడ్ చేయడంలో లోపం సంభవించింది."
        },
        imageUploader: {
            fileTooLarge: "ఫైల్ చాలా పెద్దది",
            fileTooLargeDesc: "దయచేసి 60MB కంటే తక్కువ చిత్రాన్ని ఎంచుకోండి.",
            readyToSend: "పంపడానికి సిద్ధంగా ఉంది",
            clickToSelect: "పంచుకోవడానికి చిత్రాన్ని ఎంచుకోవడానికి క్లిక్ చేయండి",
            uploaded: "అప్‌లోడ్ చేయబడింది",
            uploading: "అప్‌లోడ్ అవుతోంది...",
            sendImage: "చిత్రాన్ని పంపండి",
            failedTitle: "అప్‌లోడ్ విఫలమైంది",
            failedDescription: "మీ చిత్రాన్ని అప్‌లోడ్ చేయడంలో లోపం సంభవించింది."
        },
        imageModal: {
            units: ["బైట్స్", "KB", "MB", "GB"],
            zeroBytes: "0 బైట్స్"
        },
        groupImageList: {
            bytes: " బైట్స్",
            you: "మీరు",
            image: "చిత్రం"
        },
        groupHeader: {
            namePlaceholder: "గ్రూపు పేరు నమోదు చేయండి",
            leave: "నిష్క్రమించు"
        },
        groupStats: {
            namePlaceholder: "గ్రూపు పేరు నమోదు చేయండి",
            created: "సృష్టించబడింది",
            recently: "ఇటీవల"
        },
        shareCode: {
            shareAccess: "యాక్సెస్ పంచుకోండి",
            title: "గ్రూపు యాక్సెస్ పంచుకోండి",
            description: "ఇతరులు మీ గ్రూపులో చేరడానికి గ్రూపు కోడ్ పంచుకోండి.",
            groupCode: "గ్రూపు కోడ్",
            copied: "క్లిప్‌బోర్డ్‌కు కాపీ చేయబడింది!",
            tip: "చిట్కా:",
            tipText: "ఈ కోడ్‌ను స్నేహితులతో పంచుకోండి, తద్వారా వారు చేరి ఒకేసారి చిత్రాలను పంచుకోవడం ప్రారంభించవచ్చు!"
        },
        joinGroup: {
            successTitle: "గ్రూపులో విజయవంతంగా చేరారు!",
            successDescription: "గ్రూపు గదికి స్వాగతం.",
            failedTitle: "గ్రూపులో చేరడం విఫలమైంది",
            failedDescription: "చెల్లని రుజువులు లేదా గ్రూపు కనబడలేదు.",
            errorTitle: "లోపం",
            errorDescription: "గ్రూపులో చేరడం విఫలమైంది. దయచేసి మళ్ళీ ప్రయత్నించండి."
        },
        createGroup: {
            tryAgain: "దయచేసి మళ్ళీ ప్రయత్నించండి.",
            failedDescription: "గ్రూపు సృష్టించడం విఫలమైంది. దయచేసి మళ్ళీ ప్రయత్నించండి.",
            copiedDescription: "గ్రూపు {type} క్లిప్‌బోర్డ్‌కు కాపీ చేయబడింది."
        }
    }
}

export const mlGroup = {
    // പ്രധാന ഗ്രൂപ്പ് പേജ്
    main: {
        title: "സ്വകാര്യ ഗ്രൂപ്പുകളിൽ ചിത്രങ്ങൾ പങ്കിടുക",
        subtitle: "കോഡും പാസ്‌വേഡും ഉപയോഗിച്ച് സുരക്ഷിതമായ സ്വകാര്യ ഗ്രൂപ്പ് സൃഷ്ടിക്കുക, തുടർന്ന് നിങ്ങളുടെ സുഹൃത്തുക്കളുമായി ചിത്രങ്ങൾ പങ്കിടുക.",
        welcome: "സ്വാഗതം,",
        loading: "ലോഡ് ചെയ്യുന്നു..."
    },

    // ഗ്രൂപ്പ് സൃഷ്ടി/ചേരൽ കാർഡുകൾ
    cards: {
        create: {
            title: "ഗ്രൂപ്പ് സൃഷ്ടിക്കുക",
            description: "ചിത്രങ്ങൾ പങ്കിടുന്നതിന് പുതിയ സുരക്ഷിത ഗ്രൂപ്പ് ആരംഭിക്കുക",
            button: "ഗ്രൂപ്പ് സൃഷ്ടിക്കുക"
        },
        join: {
            title: "ഗ്രൂപ്പിൽ ചേരുക",
            description: "നിലവിലുള്ള ഗ്രൂപ്പിൽ ചേരാൻ കോഡും പാസ്‌വേഡും നൽകുക",
            button: "ഗ്രൂപ്പിൽ ചേരുക"
        }
    },

    // നിങ്ങളുടെ ഗ്രൂപ്പുകൾ വിഭാഗം
    groups: {
        title: "നിങ്ങളുടെ ഗ്രൂപ്പുകൾ",
        subtitle: "ചിത്രങ്ങൾ പങ്കിടുന്നത് തുടരുന്നതിന് ഏതെങ്കിലും ഗ്രൂപ്പിൽ ക്ലിക്ക് ചെയ്യുക",
        noGroups: "ഇതുവരെ ഗ്രൂപ്പുകളില്ല. ആരംഭിക്കാൻ നിങ്ങളുടെ ആദ്യ ഗ്രൂപ്പ് സൃഷ്ടിക്കുകയോ ചേരുകയോ ചെയ്യുക.",
        groupRoom: "ഗ്രൂപ്പ് റൂം",
        openChat: "ചാറ്റ് തുറക്കുക",
        remove: "ഗ്രൂപ്പ് നീക്കം ചെയ്യുക",
        removeConfirm: {
            title: "ഗ്രൂപ്പ് നീക്കം ചെയ്യുക",
            description: "ഈ ഗ്രൂപ്പ് നിങ്ങളുടെ ലിസ്റ്റിൽ നിന്ന് നീക്കം ചെയ്യാൻ നിങ്ങൾ ആഗ്രഹിക്കുന്നുണ്ടോ? ഗ്രൂപ്പ് കോഡും പാസ്‌വേഡും ഉപയോഗിച്ച് നിങ്ങൾക്ക് എപ്പോഴും വീണ്ടും ചേരാം.",
            cancel: "റദ്ദാക്കുക",
            confirm: "നീക്കം ചെയ്യുക"
        },
        removed: {
            title: "ഗ്രൂപ്പ് നീക്കം ചെയ്തു",
            description: "ഗ്രൂപ്പ് നിങ്ങളുടെ ലിസ്റ്റിൽ നിന്ന് നീക്കം ചെയ്തു."
        }
    },

    // ഗ്രൂപ്പ് ഹെഡർ
    header: {
        members: "അംഗങ്ങൾ",
        images: "ചിത്രങ്ങൾ",
        upload: "അപ്‌ലോഡ്",
        search: "ചിത്രങ്ങളോ ഉപയോക്താക്കളോ തിരയുക...",
        groupDashboard: "ഗ്രൂപ്പ് ഡാഷ്‌ബോർഡ്"
    },

    // ഗ്രൂപ്പ് ഡാഷ്‌ബോർഡ്
    dashboard: {
        loadingGroup: "ഗ്രൂപ്പ് ലോഡ് ചെയ്യുന്നു...",
        invalidGroup: "അസാധുവായ ഗ്രൂപ്പ് അല്ലെങ്കിൽ ആക്സസ് നിരസിച്ചു",
        failedToLoad: "ഗ്രൂപ്പ് ലോഡുചെയ്യാൻ കഴിഞ്ഞില്ല. ഹോമിലേക്ക് റീഡയറക്ട് ചെയ്യുന്നു...",
        noImages: "ചാറ്റിൽ പങ്കിട്ട ചിത്രങ്ങൾ ഇവിടെ ദൃശ്യമാകും"
    },

    // ഗാലറി വ്യൂ
    gallery: {
        searchPlaceholder: "ചിത്രങ്ങളോ ഉപയോക്താക്കളോ തിരയുക...",
        noImagesMatch: "നിങ്ങളുടെ തിരയലുമായി യോജിക്കുന്ന ചിത്രങ്ങളില്ല",
        viewModes: {
            grid: "ഗ്രിഡ് വ്യൂ",
            list: "ലിസ്റ്റ് വ്യൂ"
        }
    },

    // ഗ്രൂപ്പ് വിവര സൈഡ്‌ബാർ
    info: {
        title: "ഗ്രൂപ്പ് വിവരങ്ങൾ",
        members: "അംഗങ്ങൾ",
        groupCode: "ഗ്രൂപ്പ് കോഡ്",
        noMembers: "അംഗങ്ങളെ കണ്ടെത്തിയില്ല",
        joined: "ചേർന്നു"
    },

    // പ്രവർത്തനങ്ങൾ
    actions: {
        create: "സൃഷ്ടിക്കുക",
        join: "ചേരുക",
        cancel: "റദ്ദാക്കുക",
        save: "സേവ് ചെയ്യുക",
        update: "അപ്‌ഡേറ്റ്",
        delete: "ഇല്ലാതാക്കുക",
        rename: "പേര് മാറ്റുക",
        close: "അടയ്ക്കുക",
        back: "പിന്നിലേക്ക്",
        download: "ഡൗൺലോഡ്"
    },

    // ഫയൽ പ്രവർത്തനങ്ങൾ
    file: {
        download: "ഡൗൺലോഡ്",
        view: "കാണുക",
        delete: "ഇല്ലാതാക്കുക",
        share: "പങ്കിടുക",
        size: "ഫയൽ വലുപ്പം",
        type: "തരം",
        uploadedBy: "അപ്‌ലോഡ് ചെയ്തത്"
    },

    // സ്റ്റാറ്റസ് സന്ദേശങ്ങൾ
    status: {
        uploading: "അപ്‌ലോഡ് ചെയ്യുന്നു...",
        updating: "അപ്‌ഡേറ്റ് ചെയ്യുന്നു...",
        loading: "ലോഡ് ചെയ്യുന്നു...",
        success: "വിജയം",
        error: "പിശക്"
    },

    // മോഡലുകൾ
    modals: {
        createGroup: {
            title: "പുതിയ ഗ്രൂപ്പ് സൃഷ്ടിക്കുക",
            titleSuccess: "ഗ്രൂപ്പ് വിജയകരമായി സൃഷ്ടിച്ചു!",
            description: "സുഹൃത്തുക്കളുമായി ചിത്രങ്ങൾ പങ്കിടുന്നതിന് സുരക്ഷിതമായ സ്വകാര്യ ഗ്രൂപ്പ് സൃഷ്ടിക്കുക.",
            descriptionSuccess: "മറ്റുള്ളവർ നിങ്ങളുടെ ഗ്രൂപ്പിൽ ചേരുന്നതിന് ഈ ക്രെഡൻഷ്യലുകൾ പങ്കിടുക.",
            nameLabel: "ഗ്രൂപ്പിന്റെ പേര്",
            namePlaceholder: "ഗ്രൂപ്പിന്റെ പേര് നൽകുക",
            passwordLabel: "പാസ്‌വേഡ്",
            passwordPlaceholder: "ഗ്രൂപ്പ് പാസ്‌വേഡ് നൽകുക",
            creating: "സൃഷ്ടിക്കുന്നു...",
            create: "ഗ്രൂപ്പ് സൃഷ്ടിക്കുക",
            successTitle: "ഗ്രൂപ്പ് വിജയകരമായി സൃഷ്ടിച്ചു!",
            successDescription: "മറ്റുള്ളവർ ചേരുന്നതിന് കോഡും പാസ്‌വേഡും പങ്കിടുക.",
            groupCode: "ഗ്രൂപ്പ് കോഡ്",
            password: "പാസ്‌വേഡ്",
            important: "പ്രധാനം:",
            shareNote: "ഗ്രൂപ്പിൽ ചേരാൻ കോഡും പാസ്‌വേഡും ആവശ്യമാണ്. രണ്ടും നിങ്ങളുടെ സുഹൃത്തുക്കളുമായി പങ്കിടുന്നുണ്ടെന്ന് ഉറപ്പാക്കുക.",
            enterGroup: "ഗ്രൂപ്പിൽ പ്രവേശിക്കുക",
            copied: "പകർത്തി!"
        },
        joinGroup: {
            title: "നിലവിലുള്ള ഗ്രൂപ്പിൽ ചേരുക",
            description: "{username} ആയി ചേരുന്നു. ചേരാൻ ഗ്രൂപ്പ് കോഡും പാസ്‌വേഡും നൽകുക.",
            codeLabel: "ഗ്രൂപ്പ് കോഡ്",
            codePlaceholder: "6-അക്ഷര ഗ്രൂപ്പ് കോഡ് നൽകുക",
            passwordLabel: "പാസ്‌വേഡ്",
            passwordPlaceholder: "ഗ്രൂപ്പ് പാസ്‌വേഡ് നൽകുക",
            cancel: "റദ്ദാക്കുക",
            joining: "ചേരുന്നു...",
            join: "ഗ്രൂപ്പിൽ ചേരുക"
        },
        upload: {
            title: "ഗ്രൂപ്പിലേക്ക് ചിത്രം അപ്‌ലോഡ് ചെയ്യുക",
            description: "ഗ്രൂപ്പുമായി പങ്കിടുന്നതിന് ചിത്രങ്ങൾ തിരഞ്ഞെടുക്കുക.",
            click: "ചിത്രം തിരഞ്ഞെടുക്കാൻ ക്ലിക്ക് ചെയ്യുക",
            tap: "ചിത്രം തിരഞ്ഞെടുക്കാൻ ടാപ്പ് ചെയ്യുക",
            format: "PNG, JPG, GIF 60MB വരെ",
            share: "{username} ആയി പങ്കിടും",
            uploaded: "അപ്‌ലോഡ് ചെയ്തു",
            choose: "വേറെ തിരഞ്ഞെടുക്കുക",
            change: "ചിത്രം മാറ്റുക",
            uploading: "അപ്‌ലോഡ് ചെയ്യുന്നു",
            upload: "ചിത്രങ്ങൾ അപ്‌ലോഡ് ചെയ്യുക",
            shareImg: "ചിത്രം പങ്കിടുക",
            sharee: "പങ്കിടുക",
        },
        groupList: {
            noShared: "ഇതുവരെ ചിത്രങ്ങൾ പങ്കിട്ടിട്ടില്ല",
            noSharedDesc: "ആരംഭിക്കാൻ ഒരു ചിത്രം അപ്‌ലോഡ് ചെയ്യുക",
            image: "ചിത്രം",
            user: "ഉപയോക്താവ്",
            date: "തീയതി",
            size: "വലുപ്പം",
            actions: "പ്രവർത്തനങ്ങൾ",
            shared: "പങ്കിട്ട ചിത്രങ്ങൾ",
            list: "ലിസ്റ്റ്",
            grid: "ഗ്രിഡ്",
        },
        image: {
            shared: "പങ്കിട്ടത്",
            download: "ഡൗൺലോഡ്",
        },
        share: {
            title: "ഗ്രൂപ്പ് പങ്കിടുക",
            description: "മറ്റുള്ളവർ ചേരുന്നതിന് ഈ ഗ്രൂപ്പ് കോഡും പാസ്‌വേഡും പങ്കിടുക.",
            groupCode: "ഗ്രൂപ്പ് കോഡ്",
            password: "പാസ്‌വേഡ്",
            copyCode: "കോഡ് പകർത്തുക",
            copyPassword: "പാസ്‌വേഡ് പകർത്തുക",
            copied: "പകർത്തി!",
            shareInstructions: "നിങ്ങളുടെ ഗ്രൂപ്പിൽ ചേരുന്നതിന് ഈ വിശദാംശങ്ങൾ സുഹൃത്തുക്കൾക്ക് അയയ്ക്കുക."
        },
        authRequired: {
            title: "സൈൻ ഇൻ ചെയ്യുക അല്ലെങ്കിൽ അതിഥിയായി തുടരുക",
            description: "ഗ്രൂപ്പ് റൂമുകൾക്ക് കുറഞ്ഞത് ഒരു അതിഥി ലോഗിൻ ആവശ്യമാണ്. PikDB ഉപയോക്തൃനാമം മാത്രം ഉപയോഗിച്ച് അതിഥിയായി തുടരുക (50 MB പങ്കിട്ടത്) അല്ലെങ്കിൽ പരിധിയില്ലാത്ത പങ്കിടലിന് പൂർണ ഖാതയുമായി സൈൻ ഇൻ ചെയ്യുക.",
            authButton: "ആധികാരികതയോടെ തുടരുക",
            guestButton: "അതിഥിയായി തുടരുക",
            redirecting: "റീഡയറക്ട് ചെയ്യുന്നു...",
            close: "പിന്നിലേക്ക് പോകുക"
        },
        completeProfile: {
            title: "നിങ്ങളുടെ പ്രൊഫൈൽ പൂർത്തിയാക്കുക",
            description: "ഗ്രൂപ്പ് റൂമിനായി ഒരു ഉപയോക്തൃനാമം തിരഞ്ഞെടുക്കുക. മറ്റുള്ളവർ നിങ്ങളെ ഇങ്ങനെ കാണും.",
            nameLabel: "ഉപയോക്തൃനാമം",
            namePlaceholder: "നിങ്ങളുടെ ഉപയോക്തൃനാമം നൽകുക",
            continue: "തുടരുക",
            wait: "ദയവായി കാത്തിരിക്കുക...",
        },
        groupBlocked: {
            title: "ഗ്രൂപ്പ് ആക്സസ് നിയന്ത്രിതമാണ്",
            description: "നയ ലംഘനം കാരണം ഗ്രൂപ്പ് റൂമിലേക്കുള്ള നിങ്ങളുടെ ആക്സസ് നിയന്ത്രിച്ചിരിക്കുന്നു. ഇത് ഒരു തെറ്റാണെന്ന് നിങ്ങൾ കരുതുന്നുവെങ്കിൽ, അപ്പീൽ ചെയ്യാൻ ഞങ്ങളുടെ പിന്തുണ ടീമുമായി ബന്ധപ്പെടുക.",
            contactSupport: "പിന്തുണയെ ബന്ധപ്പെടുക",
            goBack: "പിന്നിലേക്ക് പോകുക"
        }
    },

    // ഗ്രൂപ്പ് റൂം ഘടകങ്ങൾക്കുള്ള അധിക സ്ട്രിംഗുകൾ
    extra: {
        groupsList: {
            codeCopied: "കോഡ് പകർത്തി!",
            codeCopiedDesc: "ഗ്രൂപ്പ് കോഡ് ക്ലിപ്പ്‌ബോർഡിലേക്ക് പകർത്തി.",
            groupCode: "ഗ്രൂപ്പ് കോഡ്"
        },
        groupUploader: {
            fileTooLarge: "ഫയൽ വളരെ വലുതാണ്",
            fileTooLargeDesc: "ദയവായി 60MB-ൽ താഴെയുള്ള ഒരു ചിത്രം തിരഞ്ഞെടുക്കുക.",
            successTitle: "ചിത്രം വിജയകരമായി അപ്‌ലോഡ് ചെയ്തു!",
            successDescription: "{name} ഗ്രൂപ്പുമായി പങ്കിട്ടു.",
            failedTitle: "അപ്‌ലോഡ് പരാജയപ്പെട്ടു",
            failedDescription: "നിങ്ങളുടെ ചിത്രം അപ്‌ലോഡ് ചെയ്യുന്നതിൽ ഒരു പിശക് സംഭവിച്ചു."
        },
        imageUploader: {
            fileTooLarge: "ഫയൽ വളരെ വലുതാണ്",
            fileTooLargeDesc: "ദയവായി 60MB-ൽ താഴെയുള്ള ഒരു ചിത്രം തിരഞ്ഞെടുക്കുക.",
            readyToSend: "അയയ്ക്കാൻ തയ്യാറാണ്",
            clickToSelect: "പങ്കിടുന്നതിന് ചിത്രം തിരഞ്ഞെടുക്കാൻ ക്ലിക്ക് ചെയ്യുക",
            uploaded: "അപ്‌ലോഡ് ചെയ്തു",
            uploading: "അപ്‌ലോഡ് ചെയ്യുന്നു...",
            sendImage: "ചിത്രം അയയ്ക്കുക",
            failedTitle: "അപ്‌ലോഡ് പരാജയപ്പെട്ടു",
            failedDescription: "നിങ്ങളുടെ ചിത്രം അപ്‌ലോഡ് ചെയ്യുന്നതിൽ ഒരു പിശക് സംഭവിച്ചു."
        },
        imageModal: {
            units: ["ബൈറ്റ്സ്", "KB", "MB", "GB"],
            zeroBytes: "0 ബൈറ്റ്സ്"
        },
        groupImageList: {
            bytes: " ബൈറ്റ്സ്",
            you: "നിങ്ങൾ",
            image: "ചിത്രം"
        },
        groupHeader: {
            namePlaceholder: "ഗ്രൂപ്പിന്റെ പേര് നൽകുക",
            leave: "പുറത്തുപോകുക"
        },
        groupStats: {
            namePlaceholder: "ഗ്രൂപ്പിന്റെ പേര് നൽകുക",
            created: "സൃഷ്ടിച്ചത്",
            recently: "അടുത്തിടെ"
        },
        shareCode: {
            shareAccess: "ആക്സസ് പങ്കിടുക",
            title: "ഗ്രൂപ്പ് ആക്സസ് പങ്കിടുക",
            description: "മറ്റുള്ളവർ നിങ്ങളുടെ ഗ്രൂപ്പിൽ ചേരുന്നതിന് ഗ്രൂപ്പ് കോഡ് പങ്കിടുക.",
            groupCode: "ഗ്രൂപ്പ് കോഡ്",
            copied: "ക്ലിപ്പ്‌ബോർഡിലേക്ക് പകർത്തി!",
            tip: "ടിപ്പ്:",
            tipText: "ഈ കോഡ് സുഹൃത്തുക്കളുമായി പങ്കിടുക, അവർ ചേർന്ന് ഒരുമിച്ച് ചിത്രങ്ങൾ പങ്കിടാൻ തുടങ്ങാം!"
        },
        joinGroup: {
            successTitle: "ഗ്രൂപ്പിൽ വിജയകരമായി ചേർന്നു!",
            successDescription: "ഗ്രൂപ്പ് റൂമിലേക്ക് സ്വാഗതം.",
            failedTitle: "ഗ്രൂപ്പിൽ ചേരാൻ കഴിഞ്ഞില്ല",
            failedDescription: "അസാധുവായ ക്രെഡൻഷ്യലുകൾ അല്ലെങ്കിൽ ഗ്രൂപ്പ് കണ്ടെത്തിയില്ല.",
            errorTitle: "പിശക്",
            errorDescription: "ഗ്രൂപ്പിൽ ചേരാൻ കഴിഞ്ഞില്ല. ദയവായി വീണ്ടും ശ്രമിക്കുക."
        },
        createGroup: {
            tryAgain: "ദയവായി വീണ്ടും ശ്രമിക്കുക.",
            failedDescription: "ഗ്രൂപ്പ് സൃഷ്ടിക്കാൻ കഴിഞ്ഞില്ല. ദയവായി വീണ്ടും ശ്രമിക്കുക.",
            copiedDescription: "ഗ്രൂപ്പ് {type} ക്ലിപ്പ്‌ബോർഡിലേക്ക് പകർത്തി."
        }
    }
}

export const guGroup = {
    // મુખ્ય જૂથ પૃષ્ઠ
    main: {
        title: "ખાનગી જૂથોમાં છવિઓ શેર કરો",
        subtitle: "કોડ અને પાસવર્ડથી સુરક્ષિત ખાનગી જૂથ બનાવો, પછી તમારા મિત્રો સાથે છવિઓ શેર કરો.",
        welcome: "સ્વાગત છે,",
        loading: "લોડ થઈ રહ્યું છે..."
    },

    // જૂથ બનાવો/જોડાઓ કાર્ડ્સ
    cards: {
        create: {
            title: "જૂથ બનાવો",
            description: "છવિઓ શેર કરવા માટે નવું સુરક્ષિત જૂથ શરૂ કરો",
            button: "જૂથ બનાવો"
        },
        join: {
            title: "જૂથમાં જોડાઓ",
            description: "હાલના જૂથમાં જોડાવા માટે કોડ અને પાસવર્ડ દાખલ કરો",
            button: "જૂથમાં જોડાઓ"
        }
    },

    // તમારા જૂથો વિભાગ
    groups: {
        title: "તમારા જૂથો",
        subtitle: "છવિઓ શેર કરવાનું ચાલુ રાખવા માટે કોઈપણ જૂથ પર ક્લિક કરો",
        noGroups: "હજુ કોઈ જૂથો નથી. શરૂ કરવા માટે તમારું પહેલું જૂથ બનાવો અથવા જોડાઓ.",
        groupRoom: "જૂથ રૂમ",
        openChat: "ચેટ ખોલો",
        remove: "જૂથ દૂર કરો",
        removeConfirm: {
            title: "જૂથ દૂર કરો",
            description: "શું તમે ખરેખર આ જૂથને તમારી સૂચિમાંથી દૂર કરવા માંગો છો? તમે જૂથ કોડ અને પાસવર્ડનો ઉપયોગ કરીને હંમેશા ફરીથી જોડાઈ શકો છો.",
            cancel: "રદ કરો",
            confirm: "દૂર કરો"
        },
        removed: {
            title: "જૂથ દૂર કરવામાં આવ્યું",
            description: "જૂથ તમારી સૂચિમાંથી દૂર કરવામાં આવ્યું છે."
        }
    },

    // જૂથ હેડર
    header: {
        members: "સભ્યો",
        images: "છવિઓ",
        upload: "અપલોડ",
        search: "છવિઓ અથવા વપરાશકર્તાઓ શોધો...",
        groupDashboard: "જૂથ ડેશબોર્ડ"
    },

    // જૂથ ડેશબોર્ડ
    dashboard: {
        loadingGroup: "જૂથ લોડ થઈ રહ્યું છે...",
        invalidGroup: "અમાન્ય જૂથ અથવા ઍક્સેસ નકારાઈ",
        failedToLoad: "જૂથ લોડ કરવામાં નિષ્ફળ. હોમ પર રીડાયરેક્ટ થઈ રહ્યું છે...",
        noImages: "ચેટમાં શેર કરેલી છવિઓ અહીં દેખાશે"
    },

    // ગેલેરી વ્યૂ
    gallery: {
        searchPlaceholder: "છવિઓ અથવા વપરાશકર્તાઓ શોધો...",
        noImagesMatch: "તમારી શોધ સાથે કોઈ છવિઓ મેચ થતી નથી",
        viewModes: {
            grid: "ગ્રિડ વ્યૂ",
            list: "સૂચિ વ્યૂ"
        }
    },

    // જૂથ માહિતી સાઇડબાર
    info: {
        title: "જૂથ માહિતી",
        members: "સભ્યો",
        groupCode: "જૂથ કોડ",
        noMembers: "કોઈ સભ્યો મળ્યા નથી",
        joined: "જોડાયા"
    },

    // ક્રિયાઓ
    actions: {
        create: "બનાવો",
        join: "જોડાઓ",
        cancel: "રદ કરો",
        save: "સાચવો",
        update: "અપડેટ",
        delete: "કાઢી નાખો",
        rename: "નામ બદલો",
        close: "બંધ કરો",
        back: "પાછા",
        download: "ડાઉનલોડ"
    },

    // ફાઇલ ઓપરેશન્સ
    file: {
        download: "ડાઉનલોડ",
        view: "જુઓ",
        delete: "કાઢી નાખો",
        share: "શેર કરો",
        size: "ફાઇલ સાઇઝ",
        type: "પ્રકાર",
        uploadedBy: "અપલોડ કરનાર"
    },

    // સ્ટેટસ સંદેશા
    status: {
        uploading: "અપલોડ થઈ રહ્યું છે...",
        updating: "અપડેટ થઈ રહ્યું છે...",
        loading: "લોડ થઈ રહ્યું છે...",
        success: "સફળ",
        error: "ભૂલ"
    },

    // મોડલ્સ
    modals: {
        createGroup: {
            title: "નવું જૂથ બનાવો",
            titleSuccess: "જૂથ સફળતાપૂર્વક બનાવવામાં આવ્યું!",
            description: "મિત્રો સાથે છવિઓ શેર કરવા માટે સુરક્ષિત ખાનગી જૂથ બનાવો.",
            descriptionSuccess: "અન્ય લોકો તમારા જૂથમાં જોડાઈ શકે તે માટે આ ક્રેડેન્શિયલ્સ શેર કરો.",
            nameLabel: "જૂથનું નામ",
            namePlaceholder: "જૂથનું નામ દાખલ કરો",
            passwordLabel: "પાસવર્ડ",
            passwordPlaceholder: "જૂથનો પાસવર્ડ દાખલ કરો",
            creating: "બનાવી રહ્યા છીએ...",
            create: "જૂથ બનાવો",
            successTitle: "જૂથ સફળતાપૂર્વક બનાવવામાં આવ્યું!",
            successDescription: "અન્ય લોકો જોડાઈ શકે તે માટે કોડ અને પાસવર્ડ શેર કરો.",
            groupCode: "જૂથ કોડ",
            password: "પાસવર્ડ",
            important: "મહત્વપૂર્ણ:",
            shareNote: "જૂથમાં જોડાવા માટે કોડ અને પાસવર્ડ બંને જરૂરી છે. તમારા મિત્રો સાથે બંને શેર કરવાનું ખાતરી કરો.",
            enterGroup: "જૂથમાં પ્રવેશો",
            copied: "કોપી થયું!"
        },
        joinGroup: {
            title: "હાલના જૂથમાં જોડાઓ",
            description: "{username} તરીકે જોડાઈ રહ્યા છીએ. જોડાવા માટે જૂથ કોડ અને પાસવર્ડ દાખલ કરો.",
            codeLabel: "જૂથ કોડ",
            codePlaceholder: "6-અક્ષર જૂથ કોડ દાખલ કરો",
            passwordLabel: "પાસવર્ડ",
            passwordPlaceholder: "જૂથનો પાસવર્ડ દાખલ કરો",
            cancel: "રદ કરો",
            joining: "જોડાઈ રહ્યા છીએ...",
            join: "જૂથમાં જોડાઓ"
        },
        upload: {
            title: "જૂથમાં છવિ અપલોડ કરો",
            description: "જૂથ સાથે શેર કરવા માટે છવિઓ પસંદ કરો.",
            click: "છવિ પસંદ કરવા માટે ક્લિક કરો",
            tap: "છવિ પસંદ કરવા માટે ટેપ કરો",
            format: "PNG, JPG, GIF 60MB સુધી",
            share: "{username} તરીકે શેર થશે",
            uploaded: "અપલોડ થયું",
            choose: "બીજું પસંદ કરો",
            change: "છવિ બદલો",
            uploading: "અપલોડ થઈ રહ્યું છે",
            upload: "છવિઓ અપલોડ કરો",
            shareImg: "છવિ શેર કરો",
            sharee: "શેર કરો",
        },
        groupList: {
            noShared: "હજુ કોઈ છવિઓ શેર થઈ નથી",
            noSharedDesc: "શરૂ કરવા માટે છવિ અપલોડ કરો",
            image: "છવિ",
            user: "વપરાશકર્તા",
            date: "તારીખ",
            size: "સાઇઝ",
            actions: "ક્રિયાઓ",
            shared: "શેર કરેલી છવિઓ",
            list: "સૂચિ",
            grid: "ગ્રિડ",
        },
        image: {
            shared: "દ્વારા શેર",
            download: "ડાઉનલોડ",
        },
        share: {
            title: "જૂથ શેર કરો",
            description: "અન્ય લોકો જોડાઈ શકે તે માટે આ જૂથ કોડ અને પાસવર્ડ શેર કરો.",
            groupCode: "જૂથ કોડ",
            password: "પાસવર્ડ",
            copyCode: "કોડ કોપી કરો",
            copyPassword: "પાસવર્ડ કોપી કરો",
            copied: "કોપી થયું!",
            shareInstructions: "તમારા જૂથમાં જોડાવા માટે આ વિગતો મિત્રોને મોકલો."
        },
        authRequired: {
            title: "સાઇન ઇન કરો અથવા અતિથિ તરીકે ચાલુ રાખો",
            description: "જૂથ રૂમને ઓછામાં ઓછા એક અતિથિ લોગિનની જરૂર છે. ફક્ત PikDB વપરાશકર્તા નામ સાથે અતિથિ તરીકે ચાલુ રાખો (50 MB શેર) અથવા અમર્યાદિત શેરિંગ માટે સંપૂર્ણ ખાતા સાથે સાઇન ઇન કરો.",
            authButton: "પ્રમાણીકરણ સાથે ચાલુ રાખો",
            guestButton: "અતિથિ તરીકે ચાલુ રાખો",
            redirecting: "રીડાયરેક્ટ થઈ રહ્યું છે...",
            close: "પાછા જાઓ"
        },
        completeProfile: {
            title: "તમારી પ્રોફાઇલ પૂર્ણ કરો",
            description: "જૂથ રૂમ માટે વપરાશકર્તા નામ પસંદ કરો. અન્ય લોકો તમને આ રીતે જોશે.",
            nameLabel: "વપરાશકર્તા નામ",
            namePlaceholder: "તમારું વપરાશકર્તા નામ દાખલ કરો",
            continue: "ચાલુ રાખો",
            wait: "કૃપા કરીને રાહ જુઓ...",
        },
        groupBlocked: {
            title: "જૂથ ઍક્સેસ પ્રતિબંધિત",
            description: "નીતિ ભંગને કારણે જૂથ રૂમ સુધીની તમારી ઍક્સેસ પ્રતિબંધિત કરવામાં આવી છે. જો તમને લાગે કે આ ભૂલ છે, અપીલ કરવા માટે અમારી સહાય ટીમનો સંપર્ક કરો.",
            contactSupport: "સહાયનો સંપર્ક કરો",
            goBack: "પાછા જાઓ"
        }
    },

    // જૂથ રૂમ ઘટકો માટે વધારાની સ્ટ્રિંગ્સ
    extra: {
        groupsList: {
            codeCopied: "કોડ કોપી થયો!",
            codeCopiedDesc: "જૂથ કોડ ક્લિપબોર્ડ પર કોપી થયો છે.",
            groupCode: "જૂથ કોડ"
        },
        groupUploader: {
            fileTooLarge: "ફાઇલ ખૂબ મોટી છે",
            fileTooLargeDesc: "કૃપા કરીને 60MB કરતા ઓછી છવિ પસંદ કરો.",
            successTitle: "છવિ સફળતાપૂર્વક અપલોડ થઈ!",
            successDescription: "{name} જૂથ સાથે શેર થઈ છે.",
            failedTitle: "અપલોડ નિષ્ફળ",
            failedDescription: "તમારી છવિ અપલોડ કરવામાં ભૂલ આવી."
        },
        imageUploader: {
            fileTooLarge: "ફાઇલ ખૂબ મોટી છે",
            fileTooLargeDesc: "કૃપા કરીને 60MB કરતા ઓછી છવિ પસંદ કરો.",
            readyToSend: "મોકલવા માટે તૈયાર",
            clickToSelect: "શેર કરવા માટે છવિ પસંદ કરવા ક્લિક કરો",
            uploaded: "અપલોડ થયું",
            uploading: "અપલોડ થઈ રહ્યું છે...",
            sendImage: "છવિ મોકલો",
            failedTitle: "અપલોડ નિષ્ફળ",
            failedDescription: "તમારી છવિ અપલોડ કરવામાં ભૂલ આવી."
        },
        imageModal: {
            units: ["બાઇટ્સ", "KB", "MB", "GB"],
            zeroBytes: "0 બાઇટ્સ"
        },
        groupImageList: {
            bytes: " બાઇટ્સ",
            you: "તમે",
            image: "છવિ"
        },
        groupHeader: {
            namePlaceholder: "જૂથનું નામ દાખલ કરો",
            leave: "છોડો"
        },
        groupStats: {
            namePlaceholder: "જૂથનું નામ દાખલ કરો",
            created: "બનાવ્યું",
            recently: "હાલમાં"
        },
        shareCode: {
            shareAccess: "ઍક્સેસ શેર કરો",
            title: "જૂથ ઍક્સેસ શેર કરો",
            description: "અન્ય લોકો તમારા જૂથમાં જોડાઈ શકે તે માટે જૂથ કોડ શેર કરો.",
            groupCode: "જૂથ કોડ",
            copied: "ક્લિપબોર્ડ પર કોપી થયો!",
            tip: "ટિપ:",
            tipText: "આ કોડ મિત્રો સાથે શેર કરો જેથી તેઓ જોડાઈ શકે અને સાથે મળીને છવિઓ શેર કરવાનું શરૂ કરી શકે!"
        },
        joinGroup: {
            successTitle: "જૂથમાં સફળતાપૂર્વક જોડાયા!",
            successDescription: "જૂથ રૂમમાં તમારું સ્વાગત છે.",
            failedTitle: "જૂથમાં જોડાવામાં નિષ્ફળ",
            failedDescription: "અમાન્ય ક્રેડેન્શિયલ્સ અથવા જૂથ મળ્યું નથી.",
            errorTitle: "ભૂલ",
            errorDescription: "જૂથમાં જોડાવામાં નિષ્ફળ. કૃપા કરીને ફરી પ્રયાસ કરો."
        },
        createGroup: {
            tryAgain: "કૃપા કરીને ફરી પ્રયાસ કરો.",
            failedDescription: "જૂથ બનાવવામાં નિષ્ફળ. કૃપા કરીને ફરી પ્રયાસ કરો.",
            copiedDescription: "જૂથ {type} ક્લિપબોર્ડ પર કોપી થયો છે."
        }
    }
}

export const paGroup = {
    // ਮੁੱਖ ਗਰੁੱਪ ਪੰਨਾ
    main: {
        title: "ਨਿੱਜੀ ਗਰੁੱਪਾਂ ਵਿੱਚ ਤਸਵੀਰਾਂ ਸਾਂਝੀਆਂ ਕਰੋ",
        subtitle: "ਕੋਡ ਅਤੇ ਪਾਸਵਰਡ ਨਾਲ ਇੱਕ ਸੁਰੱਖਿਅਤ ਨਿੱਜੀ ਗਰੁੱਪ ਬਣਾਓ, ਫਿਰ ਆਪਣੇ ਦੋਸਤਾਂ ਨਾਲ ਤਸਵੀਰਾਂ ਸਾਂਝੀਆਂ ਕਰੋ।",
        welcome: "ਜੀ ਆਇਆਂ ਨੂੰ,",
        loading: "ਲੋਡ ਹੋ ਰਿਹਾ ਹੈ..."
    },

    // ਗਰੁੱਪ ਬਣਾਓ/ਸ਼ਾਮਲ ਹੋਵੋ ਕਾਰਡ
    cards: {
        create: {
            title: "ਗਰੁੱਪ ਬਣਾਓ",
            description: "ਤਸਵੀਰਾਂ ਸਾਂਝੀਆਂ ਕਰਨ ਲਈ ਇੱਕ ਨਵਾਂ ਸੁਰੱਖਿਅਤ ਗਰੁੱਪ ਸ਼ੁਰੂ ਕਰੋ",
            button: "ਗਰੁੱਪ ਬਣਾਓ"
        },
        join: {
            title: "ਗਰੁੱਪ ਵਿੱਚ ਸ਼ਾਮਲ ਹੋਵੋ",
            description: "ਮੌਜੂਦਾ ਗਰੁੱਪ ਵਿੱਚ ਸ਼ਾਮਲ ਹੋਣ ਲਈ ਕੋਡ ਅਤੇ ਪਾਸਵਰਡ ਦਰਜ ਕਰੋ",
            button: "ਗਰੁੱਪ ਵਿੱਚ ਸ਼ਾਮਲ ਹੋਵੋ"
        }
    },

    // ਤੁਹਾਡੇ ਗਰੁੱਪ ਭਾਗ
    groups: {
        title: "ਤੁਹਾਡੇ ਗਰੁੱਪ",
        subtitle: "ਤਸਵੀਰਾਂ ਸਾਂਝੀਆਂ ਕਰਨਾ ਜਾਰੀ ਰੱਖਣ ਲਈ ਕਿਸੇ ਵੀ ਗਰੁੱਪ 'ਤੇ ਕਲਿੱਕ ਕਰੋ",
        noGroups: "ਅਜੇ ਕੋਈ ਗਰੁੱਪ ਨਹੀਂ। ਸ਼ੁਰੂ ਕਰਨ ਲਈ ਆਪਣਾ ਪਹਿਲਾ ਗਰੁੱਪ ਬਣਾਓ ਜਾਂ ਸ਼ਾਮਲ ਹੋਵੋ।",
        groupRoom: "ਗਰੁੱਪ ਰੂਮ",
        openChat: "ਚੈਟ ਖੋਲ੍ਹੋ",
        remove: "ਗਰੁੱਪ ਹਟਾਓ",
        removeConfirm: {
            title: "ਗਰੁੱਪ ਹਟਾਓ",
            description: "ਕੀ ਤੁਸੀਂ ਯਕੀਨੀ ਹੋ ਕਿ ਤੁਸੀਂ ਇਸ ਗਰੁੱਪ ਨੂੰ ਆਪਣੀ ਸੂਚੀ ਤੋਂ ਹਟਾਉਣਾ ਚਾਹੁੰਦੇ ਹੋ? ਤੁਸੀਂ ਗਰੁੱਪ ਕੋਡ ਅਤੇ ਪਾਸਵਰਡ ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਬਾਅਦ ਵਿੱਚ ਦੁਬਾਰਾ ਸ਼ਾਮਲ ਹੋ ਸਕਦੇ ਹੋ।",
            cancel: "ਰੱਦ ਕਰੋ",
            confirm: "ਹਟਾਓ"
        },
        removed: {
            title: "ਗਰੁੱਪ ਹਟਾ ਦਿੱਤਾ ਗਿਆ",
            description: "ਗਰੁੱਪ ਤੁਹਾਡੀ ਸੂਚੀ ਤੋਂ ਹਟਾ ਦਿੱਤਾ ਗਿਆ ਹੈ।"
        }
    },

    // ਗਰੁੱਪ ਹੈਡਰ
    header: {
        members: "ਮੈਂਬਰ",
        images: "ਤਸਵੀਰਾਂ",
        upload: "ਅਪਲੋਡ",
        search: "ਤਸਵੀਰਾਂ ਜਾਂ ਉਪਭੋਗਤਾ ਖੋਜੋ...",
        groupDashboard: "ਗਰੁੱਪ ਡੈਸ਼ਬੋਰਡ"
    },

    // ਗਰੁੱਪ ਡੈਸ਼ਬੋਰਡ
    dashboard: {
        loadingGroup: "ਗਰੁੱਪ ਲੋਡ ਹੋ ਰਿਹਾ ਹੈ...",
        invalidGroup: "ਗਲਤ ਗਰੁੱਪ ਜਾਂ ਪਹੁੰਚ ਤੋਂ ਇਨਕਾਰ",
        failedToLoad: "ਗਰੁੱਪ ਲੋਡ ਕਰਨ ਵਿੱਚ ਅਸਫਲ। ਹੋਮ ਵੱਲ ਭੇਜਿਆ ਜਾ ਰਿਹਾ ਹੈ...",
        noImages: "ਚੈਟ ਵਿੱਚ ਸਾਂਝੀਆਂ ਕੀਤੀਆਂ ਤਸਵੀਰਾਂ ਇੱਥੇ ਦਿਖਾਈ ਦੇਣਗੀਆਂ"
    },

    // ਗੈਲਰੀ ਝਲਕ
    gallery: {
        searchPlaceholder: "ਤਸਵੀਰਾਂ ਜਾਂ ਉਪਭੋਗਤਾ ਖੋਜੋ...",
        noImagesMatch: "ਤੁਹਾਡੀ ਖੋਜ ਨਾਲ ਮੇਲ ਖਾਂਦੀਆਂ ਕੋਈ ਤਸਵੀਰਾਂ ਨਹੀਂ",
        viewModes: {
            grid: "ਗ੍ਰਿਡ ਝਲਕ",
            list: "ਸੂਚੀ ਝਲਕ"
        }
    },

    // ਗਰੁੱਪ ਜਾਣਕਾਰੀ ਸਾਈਡਬਾਰ
    info: {
        title: "ਗਰੁੱਪ ਜਾਣਕਾਰੀ",
        members: "ਮੈਂਬਰ",
        groupCode: "ਗਰੁੱਪ ਕੋਡ",
        noMembers: "ਕੋਈ ਮੈਂਬਰ ਨਹੀਂ ਮਿਲੇ",
        joined: "ਸ਼ਾਮਲ ਹੋਏ"
    },

    // ਕਾਰਵਾਈਆਂ
    actions: {
        create: "ਬਣਾਓ",
        join: "ਸ਼ਾਮਲ ਹੋਵੋ",
        cancel: "ਰੱਦ ਕਰੋ",
        save: "ਸੇਵ ਕਰੋ",
        update: "ਅੱਪਡੇਟ ਕਰੋ",
        delete: "ਮਿਟਾਓ",
        rename: "ਨਾਮ ਬਦਲੋ",
        close: "ਬੰਦ ਕਰੋ",
        back: "ਪਿੱਛੇ",
        download: "ਡਾਊਨਲੋਡ"
    },

    // ਫਾਈਲ ਓਪਰੇਸ਼ਨ
    file: {
        download: "ਡਾਊਨਲੋਡ",
        view: "ਵੇਖੋ",
        delete: "ਮਿਟਾਓ",
        share: "ਸਾਂਝਾ ਕਰੋ",
        size: "ਫਾਈਲ ਆਕਾਰ",
        type: "ਕਿਸਮ",
        uploadedBy: "ਅਪਲੋਡ ਕੀਤਾ"
    },

    // ਸਥਿਤੀ ਸੁਨੇਹੇ
    status: {
        uploading: "ਅਪਲੋਡ ਹੋ ਰਿਹਾ ਹੈ...",
        updating: "ਅੱਪਡੇਟ ਹੋ ਰਿਹਾ ਹੈ...",
        loading: "ਲੋਡ ਹੋ ਰਿਹਾ ਹੈ...",
        success: "ਸਫਲ",
        error: "ਗਲਤੀ"
    },

    // ਮੋਡਲ
    modals: {
        createGroup: {
            title: "ਨਵਾਂ ਗਰੁੱਪ ਬਣਾਓ",
            titleSuccess: "ਗਰੁੱਪ ਸਫਲਤਾਪੂਰਵਕ ਬਣਾਇਆ ਗਿਆ!",
            description: "ਦੋਸਤਾਂ ਨਾਲ ਤਸਵੀਰਾਂ ਸਾਂਝੀਆਂ ਕਰਨ ਲਈ ਇੱਕ ਸੁਰੱਖਿਅਤ ਨਿੱਜੀ ਗਰੁੱਪ ਬਣਾਓ।",
            descriptionSuccess: "ਹੋਰਾਂ ਨੂੰ ਤੁਹਾਡੇ ਗਰੁੱਪ ਵਿੱਚ ਸ਼ਾਮਲ ਹੋਣ ਲਈ ਇਹ ਕ੍ਰੈਡੈਂਸ਼ੀਅਲ ਸਾਂਝੇ ਕਰੋ।",
            nameLabel: "ਗਰੁੱਪ ਦਾ ਨਾਮ",
            namePlaceholder: "ਗਰੁੱਪ ਦਾ ਨਾਮ ਦਰਜ ਕਰੋ",
            passwordLabel: "ਪਾਸਵਰਡ",
            passwordPlaceholder: "ਗਰੁੱਪ ਦਾ ਪਾਸਵਰਡ ਦਰਜ ਕਰੋ",
            creating: "ਬਣਾ ਰਿਹਾ ਹੈ...",
            create: "ਗਰੁੱਪ ਬਣਾਓ",
            successTitle: "ਗਰੁੱਪ ਸਫਲਤਾਪੂਰਵਕ ਬਣਾਇਆ ਗਿਆ!",
            successDescription: "ਹੋਰਾਂ ਨੂੰ ਸ਼ਾਮਲ ਹੋਣ ਲਈ ਕੋਡ ਅਤੇ ਪਾਸਵਰਡ ਸਾਂਝੇ ਕਰੋ।",
            groupCode: "ਗਰੁੱਪ ਕੋਡ",
            password: "ਪਾਸਵਰਡ",
            important: "ਮਹੱਤਵਪੂਰਨ:",
            shareNote: "ਗਰੁੱਪ ਵਿੱਚ ਸ਼ਾਮਲ ਹੋਣ ਲਈ ਕੋਡ ਅਤੇ ਪਾਸਵਰਡ ਦੋਵੇਂ ਜ਼ਰੂਰੀ ਹਨ। ਯਕੀਨੀ ਬਣਾਓ ਕਿ ਤੁਸੀਂ ਦੋਵੇਂ ਆਪਣੇ ਦੋਸਤਾਂ ਨਾਲ ਸਾਂਝੇ ਕਰੋ।",
            enterGroup: "ਗਰੁੱਪ ਵਿੱਚ ਦਾਖਲ ਹੋਵੋ",
            copied: "ਕਾਪੀ ਹੋ ਗਿਆ!"
        },
        joinGroup: {
            title: "ਮੌਜੂਦਾ ਗਰੁੱਪ ਵਿੱਚ ਸ਼ਾਮਲ ਹੋਵੋ",
            description: "{username} ਵਜੋਂ ਸ਼ਾਮਲ ਹੋ ਰਿਹਾ ਹੈ। ਸ਼ਾਮਲ ਹੋਣ ਲਈ ਗਰੁੱਪ ਕੋਡ ਅਤੇ ਪਾਸਵਰਡ ਦਰਜ ਕਰੋ।",
            codeLabel: "ਗਰੁੱਪ ਕੋਡ",
            codePlaceholder: "6-ਅੱਖਰ ਗਰੁੱਪ ਕੋਡ ਦਰਜ ਕਰੋ",
            passwordLabel: "ਪਾਸਵਰਡ",
            passwordPlaceholder: "ਗਰੁੱਪ ਦਾ ਪਾਸਵਰਡ ਦਰਜ ਕਰੋ",
            cancel: "ਰੱਦ ਕਰੋ",
            joining: "ਸ਼ਾਮਲ ਹੋ ਰਿਹਾ ਹੈ...",
            join: "ਗਰੁੱਪ ਵਿੱਚ ਸ਼ਾਮਲ ਹੋਵੋ"
        },
        upload: {
            title: "ਗਰੁੱਪ ਵਿੱਚ ਤਸਵੀਰ ਅਪਲੋਡ ਕਰੋ",
            description: "ਗਰੁੱਪ ਨਾਲ ਸਾਂਝਾ ਕਰਨ ਲਈ ਤਸਵੀਰਾਂ ਚੁਣੋ।",
            click: "ਤਸਵੀਰ ਚੁਣਨ ਲਈ ਕਲਿੱਕ ਕਰੋ",
            tap: "ਤਸਵੀਰ ਚੁਣਨ ਲਈ ਟੈਪ ਕਰੋ",
            format: "PNG, JPG, GIF 60MB ਤੱਕ",
            share: "{username} ਵਜੋਂ ਸਾਂਝੀ ਕੀਤੀ ਜਾਵੇਗੀ",
            uploaded: "ਅਪਲੋਡ ਹੋਈ",
            choose: "ਹੋਰ ਚੁਣੋ",
            change: "ਤਸਵੀਰ ਬਦਲੋ",
            uploading: "ਅਪਲੋਡ ਹੋ ਰਿਹਾ ਹੈ",
            upload: "ਤਸਵੀਰਾਂ ਅਪਲੋਡ ਕਰੋ",
            shareImg: "ਤਸਵੀਰ ਸਾਂਝੀ ਕਰੋ",
            sharee: "ਸਾਂਝਾ ਕਰੋ",
        },
        groupList: {
            noShared: "ਅਜੇ ਕੋਈ ਤਸਵੀਰਾਂ ਸਾਂਝੀਆਂ ਨਹੀਂ ਕੀਤੀਆਂ",
            noSharedDesc: "ਸ਼ੁਰੂ ਕਰਨ ਲਈ ਤਸਵੀਰ ਅਪਲੋਡ ਕਰੋ",
            image: "ਤਸਵੀਰ",
            user: "ਉਪਭੋਗਤਾ",
            date: "ਤਾਰੀਖ",
            size: "ਆਕਾਰ",
            actions: "ਕਾਰਵਾਈਆਂ",
            shared: "ਸਾਂਝੀਆਂ ਕੀਤੀਆਂ ਤਸਵੀਰਾਂ",
            list: "ਸੂਚੀ",
            grid: "ਗ੍ਰਿਡ",
        },
        image: {
            shared: "ਸਾਂਝੀ ਕੀਤੀ",
            download: "ਡਾਊਨਲੋਡ",
        },
        share: {
            title: "ਗਰੁੱਪ ਸਾਂਝਾ ਕਰੋ",
            description: "ਹੋਰਾਂ ਨੂੰ ਸ਼ਾਮਲ ਹੋਣ ਲਈ ਇਹ ਗਰੁੱਪ ਕੋਡ ਅਤੇ ਪਾਸਵਰਡ ਸਾਂਝੇ ਕਰੋ।",
            groupCode: "ਗਰੁੱਪ ਕੋਡ",
            password: "ਪਾਸਵਰਡ",
            copyCode: "ਕੋਡ ਕਾਪੀ ਕਰੋ",
            copyPassword: "ਪਾਸਵਰਡ ਕਾਪੀ ਕਰੋ",
            copied: "ਕਾਪੀ ਹੋ ਗਿਆ!",
            shareInstructions: "ਤੁਹਾਡੇ ਗਰੁੱਪ ਵਿੱਚ ਸ਼ਾਮਲ ਹੋਣ ਲਈ ਇਹ ਵੇਰਵੇ ਦੋਸਤਾਂ ਨੂੰ ਭੇਜੋ।"
        },
        authRequired: {
            title: "ਸਾਈਨ ਇਨ ਕਰੋ ਜਾਂ ਮਹਿਮਾਨ ਵਜੋਂ ਜਾਰੀ ਰੱਖੋ",
            description: "ਗਰੁੱਪ ਰੂਮ ਲਈ ਘੱਟੋ-ਘੱਟ ਇੱਕ ਮਹਿਮਾਨ ਲੌਗਇਨ ਚਾਹੀਦਾ ਹੈ। ਸਿਰਫ਼ PikDB ਉਪਭੋਗਤਾ ਨਾਮ ਨਾਲ ਮਹਿਮਾਨ ਵਜੋਂ ਜਾਰੀ ਰੱਖੋ (50 MB ਸਾਂਝਾ) ਜਾਂ ਅਸੀਮਤ ਸਾਂਝਾ ਕਰਨ ਲਈ ਪੂਰੇ ਖਾਤੇ ਨਾਲ ਸਾਈਨ ਇਨ ਕਰੋ।",
            authButton: "ਪ੍ਰਮਾਣੀਕਰਨ ਨਾਲ ਜਾਰੀ ਰੱਖੋ",
            guestButton: "ਮਹਿਮਾਨ ਵਜੋਂ ਜਾਰੀ ਰੱਖੋ",
            redirecting: "ਭੇਜਿਆ ਜਾ ਰਿਹਾ ਹੈ...",
            close: "ਪਿੱਛੇ ਜਾਓ"
        },
        completeProfile: {
            title: "ਆਪਣੀ ਪ੍ਰੋਫ਼ਾਈਲ ਪੂਰੀ ਕਰੋ",
            description: "ਗਰੁੱਪ ਰੂਮ ਲਈ ਉਪਭੋਗਤਾ ਨਾਮ ਚੁਣੋ। ਹੋਰ ਤੁਹਾਨੂੰ ਇਸ ਤਰ੍ਹਾਂ ਦੇਖਣਗੇ।",
            nameLabel: "ਉਪਭੋਗਤਾ ਨਾਮ",
            namePlaceholder: "ਆਪਣਾ ਉਪਭੋਗਤਾ ਨਾਮ ਦਰਜ ਕਰੋ",
            continue: "ਜਾਰੀ ਰੱਖੋ",
            wait: "ਕਿਰਪਾ ਕਰਕੇ ਉਡੀਕ ਕਰੋ...",
        },
        groupBlocked: {
            title: "ਗਰੁੱਪ ਪਹੁੰਚ ਪਾਬੰਦੀਸ਼ੁਦਾ",
            description: "ਨੀਤੀ ਉਲੰਘਣਾ ਕਾਰਨ ਗਰੁੱਪ ਰੂਮ ਤੱਕ ਤੁਹਾਡੀ ਪਹੁੰਚ ਪਾਬੰਦ ਕੀਤੀ ਗਈ ਹੈ। ਜੇ ਤੁਸੀਂ ਮੰਨਦੇ ਹੋ ਕਿ ਇਹ ਗਲਤੀ ਹੈ, ਤਾਂ ਅਪੀਲ ਕਰਨ ਲਈ ਸਾਡੀ ਸਹਾਇਤਾ ਟੀਮ ਨਾਲ ਸੰਪਰਕ ਕਰੋ।",
            contactSupport: "ਸਹਾਇਤਾ ਨਾਲ ਸੰਪਰਕ ਕਰੋ",
            goBack: "ਪਿੱਛੇ ਜਾਓ"
        }
    },

    // ਗਰੁੱਪ ਰੂਮ ਭਾਗਾਂ ਲਈ ਵਾਧੂ ਸਤਰਾਂ
    extra: {
        groupsList: {
            codeCopied: "ਕੋਡ ਕਾਪੀ ਹੋ ਗਿਆ!",
            codeCopiedDesc: "ਗਰੁੱਪ ਕੋਡ ਕਲਿੱਪਬੋਰਡ 'ਤੇ ਕਾਪੀ ਕਰ ਦਿੱਤਾ ਗਿਆ ਹੈ।",
            groupCode: "ਗਰੁੱਪ ਕੋਡ"
        },
        groupUploader: {
            fileTooLarge: "ਫਾਈਲ ਬਹੁਤ ਵੱਡੀ ਹੈ",
            fileTooLargeDesc: "ਕਿਰਪਾ ਕਰਕੇ 60MB ਤੋਂ ਘੱਟ ਦੀ ਤਸਵੀਰ ਚੁਣੋ।",
            successTitle: "ਤਸਵੀਰ ਸਫਲਤਾਪੂਰਵਕ ਅਪਲੋਡ ਹੋ ਗਈ!",
            successDescription: "{name} ਗਰੁੱਪ ਨਾਲ ਸਾਂਝੀ ਕੀਤੀ ਗਈ ਹੈ।",
            failedTitle: "ਅਪਲੋਡ ਅਸਫਲ",
            failedDescription: "ਤੁਹਾਡੀ ਤਸਵੀਰ ਅਪਲੋਡ ਕਰਨ ਵਿੱਚ ਗਲਤੀ ਆਈ।"
        },
        imageUploader: {
            fileTooLarge: "ਫਾਈਲ ਬਹੁਤ ਵੱਡੀ ਹੈ",
            fileTooLargeDesc: "ਕਿਰਪਾ ਕਰਕੇ 60MB ਤੋਂ ਘੱਟ ਦੀ ਤਸਵੀਰ ਚੁਣੋ।",
            readyToSend: "ਭੇਜਣ ਲਈ ਤਿਆਰ",
            clickToSelect: "ਸਾਂਝਾ ਕਰਨ ਲਈ ਤਸਵੀਰ ਚੁਣਨ ਲਈ ਕਲਿੱਕ ਕਰੋ",
            uploaded: "ਅਪਲੋਡ ਹੋਈ",
            uploading: "ਅਪਲੋਡ ਹੋ ਰਿਹਾ ਹੈ...",
            sendImage: "ਤਸਵੀਰ ਭੇਜੋ",
            failedTitle: "ਅਪਲੋਡ ਅਸਫਲ",
            failedDescription: "ਤੁਹਾਡੀ ਤਸਵੀਰ ਅਪਲੋਡ ਕਰਨ ਵਿੱਚ ਗਲਤੀ ਆਈ।"
        },
        imageModal: {
            units: ["ਬਾਈਟਸ", "KB", "MB", "GB"],
            zeroBytes: "0 ਬਾਈਟਸ"
        },
        groupImageList: {
            bytes: " ਬਾਈਟਸ",
            you: "ਤੁਸੀਂ",
            image: "ਤਸਵੀਰ"
        },
        groupHeader: {
            namePlaceholder: "ਗਰੁੱਪ ਦਾ ਨਾਮ ਦਰਜ ਕਰੋ",
            leave: "ਛੱਡੋ"
        },
        groupStats: {
            namePlaceholder: "ਗਰੁੱਪ ਦਾ ਨਾਮ ਦਰਜ ਕਰੋ",
            created: "ਬਣਾਇਆ ਗਿਆ",
            recently: "ਹਾਲ ਹੀ ਵਿੱਚ"
        },
        shareCode: {
            shareAccess: "ਪਹੁੰਚ ਸਾਂਝੀ ਕਰੋ",
            title: "ਗਰੁੱਪ ਪਹੁੰਚ ਸਾਂਝੀ ਕਰੋ",
            description: "ਹੋਰਾਂ ਨੂੰ ਤੁਹਾਡੇ ਗਰੁੱਪ ਵਿੱਚ ਸ਼ਾਮਲ ਹੋਣ ਲਈ ਗਰੁੱਪ ਕੋਡ ਸਾਂਝਾ ਕਰੋ।",
            groupCode: "ਗਰੁੱਪ ਕੋਡ",
            copied: "ਕਲਿੱਪਬੋਰਡ 'ਤੇ ਕਾਪੀ ਹੋ ਗਿਆ!",
            tip: "ਸੁਝਾਅ:",
            tipText: "ਇਹ ਕੋਡ ਦੋਸਤਾਂ ਨਾਲ ਸਾਂਝਾ ਕਰੋ ਤਾਂ ਜੋ ਉਹ ਸ਼ਾਮਲ ਹੋ ਕੇ ਇਕੱਠੇ ਤਸਵੀਰਾਂ ਸਾਂਝੀਆਂ ਕਰ ਸਕਣ!"
        },
        joinGroup: {
            successTitle: "ਗਰੁੱਪ ਵਿੱਚ ਸਫਲਤਾਪੂਰਵਕ ਸ਼ਾਮਲ ਹੋਏ!",
            successDescription: "ਗਰੁੱਪ ਰੂਮ ਵਿੱਚ ਤੁਹਾਡਾ ਸਵਾਗਤ ਹੈ।",
            failedTitle: "ਗਰੁੱਪ ਵਿੱਚ ਸ਼ਾਮਲ ਹੋਣ ਵਿੱਚ ਅਸਫਲ",
            failedDescription: "ਗਲਤ ਕ੍ਰੈਡੈਂਸ਼ੀਅਲ ਜਾਂ ਗਰੁੱਪ ਨਹੀਂ ਮਿਲਿਆ।",
            errorTitle: "ਗਲਤੀ",
            errorDescription: "ਗਰੁੱਪ ਵਿੱਚ ਸ਼ਾਮਲ ਹੋਣ ਵਿੱਚ ਅਸਫਲ। ਕਿਰਪਾ ਕਰਕੇ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।"
        },
        createGroup: {
            tryAgain: "ਕਿਰਪਾ ਕਰਕੇ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।",
            failedDescription: "ਗਰੁੱਪ ਬਣਾਉਣ ਵਿੱਚ ਅਸਫਲ। ਕਿਰਪਾ ਕਰਕੇ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।",
            copiedDescription: "ਗਰੁੱਪ {type} ਕਲਿੱਪਬੋਰਡ 'ਤੇ ਕਾਪੀ ਕਰ ਦਿੱਤਾ ਗਿਆ ਹੈ।"
        }
    }
}

export const haGroup = {
    // Babban shafin rukuni
    main: {
        title: "Raba Hotuna a Ƙungiyoyi Masu Zaman Kansu",
        subtitle: "Ƙirƙiri ƙungiya mai zaman kanta tare da lamba da kalmar sirri, sa'annan ku raba hotuna da abokanku.",
        welcome: "Barka da zuwa,",
        loading: "Ana lodawa..."
    },

    // Katunan ƙirƙira/shiga ƙungiya
    cards: {
        create: {
            title: "Ƙirƙiri Ƙungiya",
            description: "Fara sabuwar ƙungiya mai tsaro don raba hotuna",
            button: "Ƙirƙiri Ƙungiya"
        },
        join: {
            title: "Shiga Ƙungiya",
            description: "Shigar da lamba da kalmar sirri don shiga ƙungiya da take nan",
            button: "Shiga Ƙungiya"
        }
    },

    // Sashe na ƙungiyoyinka
    groups: {
        title: "Ƙungiyoyinka",
        subtitle: "Danna kowace ƙungiya don ci gaba da raba hotuna",
        noGroups: "Babu ƙungiyoyi tukuna. Ƙirƙiri ko shiga ƙungiyar ka ta farko don farawa.",
        groupRoom: "Ɗakin Ƙungiya",
        openChat: "Buɗe Tattaunawa",
        remove: "Cire Ƙungiya",
        removeConfirm: {
            title: "Cire Ƙungiya",
            description: "Shin ka tabbata kana son cire wannan ƙungiya daga jerin ka? Koyaushe zaka iya sake shiga ta amfani da lambar ƙungiya da kalmar sirri.",
            cancel: "Soke",
            confirm: "Cire"
        },
        removed: {
            title: "An cire ƙungiya",
            description: "An cire ƙungiya daga jerin ka."
        }
    },

    // Kan take na ƙungiya
    header: {
        members: "membobi",
        images: "hotuna",
        upload: "Loda",
        search: "Nemi hotuna ko masu amfani...",
        groupDashboard: "Allon Ƙungiya"
    },

    // Allon ƙungiya
    dashboard: {
        loadingGroup: "Ana lodar ƙungiya...",
        invalidGroup: "Ƙungiya mara inganci ko an ƙi isa",
        failedToLoad: "An kasa lodar ƙungiya. Ana sauya shafi zuwa gida...",
        noImages: "Hotunan da aka raba a tattaunawa za su bayyana anan"
    },

    // Hangen nune-nunen gallery
    gallery: {
        searchPlaceholder: "Nemi hotuna ko masu amfani...",
        noImagesMatch: "Babu hotunan da suka dace da neman ka",
        viewModes: {
            grid: "Hangen Grid",
            list: "Hangen Jerin"
        }
    },

    // Sidebar na bayanan ƙungiya
    info: {
        title: "Bayanan Ƙungiya",
        members: "Membobi",
        groupCode: "Lambar Ƙungiya",
        noMembers: "Ba a sami membobi ba",
        joined: "An shiga"
    },

    // Ayyuka
    actions: {
        create: "Ƙirƙira",
        join: "Shiga",
        cancel: "Soke",
        save: "Ajiye",
        update: "Sabunta",
        delete: "Share",
        rename: "Sake suna",
        close: "Rufe",
        back: "Baya",
        download: "Saukar"
    },

    // Ayyukan fayiloli
    file: {
        download: "Saukar",
        view: "Duba",
        delete: "Share",
        share: "Raba",
        size: "Girman fayil",
        type: "Nau'i",
        uploadedBy: "Wanda ya loda"
    },

    // Saƙonnin matsayi
    status: {
        uploading: "Ana lodawa...",
        updating: "Ana sabuntawa...",
        loading: "Ana lodawa...",
        success: "Nasara",
        error: "Kuskure"
    },

    // Modals
    modals: {
        createGroup: {
            title: "Ƙirƙiri Sabuwar Ƙungiya",
            titleSuccess: "An Ƙirƙiri Ƙungiya da Nasara!",
            description: "Ƙirƙiri ƙungiya mai zaman kanta mai tsaro don raba hotuna da abokai.",
            descriptionSuccess: "Raba waɗannan bayanan shiga da wasu don su iya shiga ƙungiyar ka.",
            nameLabel: "Sunan Ƙungiya",
            namePlaceholder: "Shigar da sunan ƙungiya",
            passwordLabel: "Kalmar Sirri",
            passwordPlaceholder: "Shigar da kalmar sirri ta ƙungiya",
            creating: "Ana ƙirƙira...",
            create: "Ƙirƙiri Ƙungiya",
            successTitle: "An ƙirƙiri ƙungiya da nasara!",
            successDescription: "Raba lambar da kalmar sirri da wasu don su iya shiga.",
            groupCode: "Lambar Ƙungiya",
            password: "Kalmar Sirri",
            important: "Muhimmi:",
            shareNote: "Duka lambar da kalmar sirri suna buƙata don shiga ƙungiya. Tabbatar ka raba duka biyun da abokan ka.",
            enterGroup: "Shiga Ƙungiya",
            copied: "an kwafi!"
        },
        joinGroup: {
            title: "Shiga Ƙungiya da Take Nan",
            description: "Ana shiga a matsayin {username}. Shigar da lambar ƙungiya da kalmar sirri don shiga.",
            codeLabel: "Lambar Ƙungiya",
            codePlaceholder: "Shigar da lambar ƙungiya mai haruffa 6",
            passwordLabel: "Kalmar Sirri",
            passwordPlaceholder: "Shigar da kalmar sirri ta ƙungiya",
            cancel: "Soke",
            joining: "Ana shiga...",
            join: "Shiga Ƙungiya"
        },
        upload: {
            title: "Loda Hoto zuwa Ƙungiya",
            description: "Zaɓi hotuna don raba tare da ƙungiya.",
            click: "Danna don zaɓar hoto",
            tap: "Taɓa don zaɓar hoto",
            format: "PNG, JPG, GIF har zuwa 60MB",
            share: "Za a raba a matsayin {username}",
            uploaded: "an loda",
            choose: "Zaɓi Wani",
            change: "Canza Hoto",
            uploading: "Ana lodawa",
            upload: "Loda Hotuna",
            shareImg: "Raba Hoto",
            sharee: "Raba",
        },
        groupList: {
            noShared: "Ba a raba wani hoto tukuna",
            noSharedDesc: "Loda hoto don farawa",
            image: "Hoto",
            user: "Mai amfani",
            date: "Kwanan wata",
            size: "Girma",
            actions: "Ayyuka",
            shared: "Hotunan da aka Raba",
            list: "Jerin",
            grid: "Grid",
        },
        image: {
            shared: "Wanda ya raba",
            download: "Saukar",
        },
        share: {
            title: "Raba Ƙungiya",
            description: "Raba wannan lambar ƙungiya da kalmar sirri da wasu don su iya shiga.",
            groupCode: "Lambar Ƙungiya",
            password: "Kalmar Sirri",
            copyCode: "Kwafi Lambar",
            copyPassword: "Kwafi Kalmar Sirri",
            copied: "An kwafi!",
            shareInstructions: "Aika waɗannan bayanan ga abokai don su iya shiga ƙungiyar ka."
        },
        authRequired: {
            title: "Shiga ko ci gaba a matsayin baƙo",
            description: "Ɗakunan ƙungiya suna buƙatar aƙalla shigar baƙo. Ci gaba a matsayin baƙo tare da sunan mai amfani na PikDB kawai (50 MB raba), ko shiga da cikakken asusu don raba mara iyaka.",
            authButton: "Ci gaba da Tabbatarwa",
            guestButton: "Ci gaba a matsayin Baƙo",
            redirecting: "Ana sauya shafi...",
            close: "Koma baya"
        },
        completeProfile: {
            title: "Kammala bayanin ka",
            description: "Zaɓi sunan mai amfani don Ɗakin Ƙungiya. Haka wasu za su ga ka.",
            nameLabel: "Sunan mai amfani",
            namePlaceholder: "Shigar da sunan ka na mai amfani",
            continue: "Ci gaba",
            wait: "Da fatan za a jira...",
        },
        groupBlocked: {
            title: "An Taƙaita Isar Ƙungiya",
            description: "An taƙaita isar ka zuwa Ɗakin Ƙungiya saboda keta doka. Idan kana ganin wannan kuskure ne, da fatan za a tuntuɓi ƙungiyar tallafin mu don ɗauka.",
            contactSupport: "Tuntuɓi Tallafi",
            goBack: "Koma Baya"
        }
    },

    // Ƙarin rubutu don sassan ɗakin ƙungiya
    extra: {
        groupsList: {
            codeCopied: "An kwafi lambar!",
            codeCopiedDesc: "An kwafi lambar ƙungiya zuwa allo.",
            groupCode: "Lambar Ƙungiya"
        },
        groupUploader: {
            fileTooLarge: "Fayil ya yi girma da yawa",
            fileTooLargeDesc: "Da fatan za a zaɓi hoto ƙasa da 60MB.",
            successTitle: "An loda hoto da nasara!",
            successDescription: "An raba {name} tare da ƙungiya.",
            failedTitle: "Lodawa ta gaza",
            failedDescription: "An sami kuskure yayin lodar hoton ka."
        },
        imageUploader: {
            fileTooLarge: "Fayil ya yi girma da yawa",
            fileTooLargeDesc: "Da fatan za a zaɓi hoto ƙasa da 60MB.",
            readyToSend: "Shirye don aikawa",
            clickToSelect: "Danna don zaɓar hoto don raba",
            uploaded: "an loda",
            uploading: "Ana lodawa...",
            sendImage: "Aika Hoto",
            failedTitle: "Lodawa ta gaza",
            failedDescription: "An sami kuskure yayin lodar hoton ka."
        },
        imageModal: {
            units: ["Bytes", "KB", "MB", "GB"],
            zeroBytes: "0 Bytes"
        },
        groupImageList: {
            bytes: " bytes",
            you: "Kai",
            image: "Hoto"
        },
        groupHeader: {
            namePlaceholder: "Shigar da sunan ƙungiya",
            leave: "Bar"
        },
        groupStats: {
            namePlaceholder: "Shigar da sunan ƙungiya",
            created: "An ƙirƙira",
            recently: "kwanan nan"
        },
        shareCode: {
            shareAccess: "Raba Isa",
            title: "Raba Isar Ƙungiya",
            description: "Raba lambar ƙungiya da wasu don su iya shiga ƙungiyar ka.",
            groupCode: "Lambar Ƙungiya",
            copied: "An kwafi zuwa allo!",
            tip: "Shawara:",
            tipText: "Raba wannan lambar da abokai don su iya shiga kuma su fara raba hotuna tare!"
        },
        joinGroup: {
            successTitle: "An shiga ƙungiya da nasara!",
            successDescription: "Barka da zuwa ɗakin ƙungiya.",
            failedTitle: "An kasa shiga ƙungiya",
            failedDescription: "Bayanan shiga marasa inganci ko ba a sami ƙungiya ba.",
            errorTitle: "Kuskure",
            errorDescription: "An kasa shiga ƙungiya. Da fatan za a sake gwadawa."
        },
        createGroup: {
            tryAgain: "Da fatan za a sake gwadawa.",
            failedDescription: "An kasa ƙirƙiri ƙungiya. Da fatan za a sake gwadawa.",
            copiedDescription: "An kwafi ƙungiya {type} zuwa allo."
        }
    }
}

export const yoGroup = {
    // Ojú-ewé àkọ́kọ́ ẹgbẹ́
    main: {
        title: "Pín Àwòrán ní àwọn Ẹgbẹ́ Aládàáṣiṣẹ́",
        subtitle: "Ṣẹ̀dá ẹgbẹ́ aládàáṣiṣẹ́ tí ó ní ààbò pẹ̀lú kóòdù àti ọ̀rọ̀ aṣínà, lẹ́yìn náà pín àwòrán pẹ̀lú àwọn ọ̀rẹ́ rẹ.",
        welcome: "Kú àbọ̀,",
        loading: "Ń gbé wọlé..."
    },

    // Àwọn káàdì ṣíṣẹ̀dá/darapọ̀ mọ́ ẹgbẹ́
    cards: {
        create: {
            title: "Ṣẹ̀dá Ẹgbẹ́",
            description: "Bẹ̀rẹ̀ ẹgbẹ́ tuntun tí ó ní ààbò fún pípín àwòrán",
            button: "Ṣẹ̀dá Ẹgbẹ́"
        },
        join: {
            title: "Darapọ̀ mọ́ Ẹgbẹ́",
            description: "Tẹ kóòdù àti ọ̀rọ̀ aṣínà láti darapọ̀ mọ́ ẹgbẹ́ tí ó wà tẹ́lẹ̀",
            button: "Darapọ̀ mọ́ Ẹgbẹ́"
        }
    },

    // Àpá àwọn ẹgbẹ́ rẹ
    groups: {
        title: "Àwọn Ẹgbẹ́ Rẹ",
        subtitle: "Tẹ ẹgbẹ́ kankan láti tẹ̀síwájú pípín àwòrán",
        noGroups: "Kò tíì sí ẹgbẹ́ kankan. Ṣẹ̀dá tàbí darapọ̀ mọ́ ẹgbẹ́ àkọ́kọ́ rẹ láti bẹ̀rẹ̀.",
        groupRoom: "Yàrá Ẹgbẹ́",
        openChat: "Ṣí Ìféhontóhànshílẹ̀",
        remove: "Yọ Ẹgbẹ́ Kúrò",
        removeConfirm: {
            title: "Yọ Ẹgbẹ́ Kúrò",
            description: "Ṣé ó dájú pé o fẹ́ yọ ẹgbẹ́ yìí kúrò nínú àtòjọ rẹ? O lè tún darapọ̀ mọ́ nígbà kankan nípa lílo kóòdù ẹgbẹ́ àti ọ̀rọ̀ aṣínà.",
            cancel: "Fagi lé",
            confirm: "Yọ kúrò"
        },
        removed: {
            title: "A ti yọ ẹgbẹ́ kúrò",
            description: "A ti yọ ẹgbẹ́ kúrò nínú àtòjọ rẹ."
        }
    },

    // Àkọ́lé ẹgbẹ́
    header: {
        members: "àwọn ọmọ ẹgbẹ́",
        images: "àwòrán",
        upload: "Gbé sókè",
        search: "Wá àwòrán tàbí àwọn olùmúlò...",
        groupDashboard: "Pátákó Ẹgbẹ́"
    },

    // Pátákó ẹgbẹ́
    dashboard: {
        loadingGroup: "Ń gbé ẹgbẹ́ wọlé...",
        invalidGroup: "Ẹgbẹ́ tí kò tọ́ tàbí a ti kọ ààyè",
        failedToLoad: "Ó kùnà láti gbé ẹgbẹ́ wọlé. Ń darí padà sí ilé...",
        noImages: "Àwọn àwòrán tí a pín ní ìféhontóhànshílẹ̀ yóò hàn níbí"
    },

    // Ìwò gálẹ́rì
    gallery: {
        searchPlaceholder: "Wá àwòrán tàbí àwọn olùmúlò...",
        noImagesMatch: "Kò sí àwòrán tí ó bá ìwádìí rẹ mu",
        viewModes: {
            grid: "Ìwò Gíríìdì",
            list: "Ìwò Àtòjọ"
        }
    },

    // Ẹ̀gbẹ́ alàyé ẹ̀gbẹ́
    info: {
        title: "Àlàyé Ẹgbẹ́",
        members: "Àwọn Ọmọ Ẹgbẹ́",
        groupCode: "Kóòdù Ẹgbẹ́",
        noMembers: "A kò rí ọmọ ẹgbẹ́ kankan",
        joined: "Ó darapọ̀"
    },

    // Àwọn ìṣe
    actions: {
        create: "Ṣẹ̀dá",
        join: "Darapọ̀",
        cancel: "Fagi lé",
        save: "Fipamọ́",
        update: "Ṣe àtúnṣe",
        delete: "Pa rẹ́",
        rename: "Tún sọ orúkọ",
        close: "Pa dé",
        back: "Padà",
        download: "Ṣe ìgbàlọ́"
    },

    // Àwọn iṣẹ́ fáìlì
    file: {
        download: "Ṣe ìgbàlọ́",
        view: "Wò",
        delete: "Pa rẹ́",
        share: "Pín",
        size: "Ìwọ̀n fáìlì",
        type: "Irúfẹ́",
        uploadedBy: "Ẹni tí ó gbé sókè"
    },

    // Àwọn ìfitónilétí ipò
    status: {
        uploading: "Ń gbé sókè...",
        updating: "Ń ṣe àtúnṣe...",
        loading: "Ń gbé wọlé...",
        success: "Àṣeyọrí",
        error: "Àṣìṣe"
    },

    // Àwọn módàlù
    modals: {
        createGroup: {
            title: "Ṣẹ̀dá Ẹgbẹ́ Tuntun",
            titleSuccess: "A Ti Ṣẹ̀dá Ẹgbẹ́ Pẹ̀lú Àṣeyọrí!",
            description: "Ṣẹ̀dá ẹgbẹ́ aládàáṣiṣẹ́ tí ó ní ààbò fún pípín àwòrán pẹ̀lú àwọn ọ̀rẹ́.",
            descriptionSuccess: "Pín àwọn ìwọ̀nyí pẹ̀lú àwọn mìíràn kí wọn lè darapọ̀ mọ́ ẹgbẹ́ rẹ.",
            nameLabel: "Orúkọ Ẹgbẹ́",
            namePlaceholder: "Tẹ orúkọ ẹgbẹ́",
            passwordLabel: "Ọ̀rọ̀ Aṣínà",
            passwordPlaceholder: "Tẹ ọ̀rọ̀ aṣínà ẹgbẹ́",
            creating: "Ń ṣẹ̀dá...",
            create: "Ṣẹ̀dá Ẹgbẹ́",
            successTitle: "A ti ṣẹ̀dá ẹgbẹ́ pẹ̀lú àṣeyọrí!",
            successDescription: "Pín kóòdù àti ọ̀rọ̀ aṣínà pẹ̀lú àwọn mìíràn kí wọn lè darapọ̀.",
            groupCode: "Kóòdù Ẹgbẹ́",
            password: "Ọ̀rọ̀ Aṣínà",
            important: "Pàtàkì:",
            shareNote: "Kóòdù àti ọ̀rọ̀ aṣínà méjèèjjì ni a nílò láti darapọ̀ mọ́ ẹgbẹ́. Ri dájú pé o pín méjèèjì pẹ̀lú àwọn ọ̀rẹ́ rẹ.",
            enterGroup: "Wọ Ẹgbẹ́",
            copied: "a ti ṣe ẹ̀dà!"
        },
        joinGroup: {
            title: "Darapọ̀ mọ́ Ẹgbẹ́ Tí Ó Wà Tẹ́lẹ̀",
            description: "Ń darapọ̀ gẹ́gẹ́ bí {username}. Tẹ kóòdù ẹgbẹ́ àti ọ̀rọ̀ aṣínà láti darapọ̀.",
            codeLabel: "Kóòdù Ẹgbẹ́",
            codePlaceholder: "Tẹ kóòdù ẹgbẹ́ oní-lẹ́tà-mẹ́fà",
            passwordLabel: "Ọ̀rọ̀ Aṣínà",
            passwordPlaceholder: "Tẹ ọ̀rọ̀ aṣínà ẹgbẹ́",
            cancel: "Fagi lé",
            joining: "Ń darapọ̀...",
            join: "Darapọ̀ mọ́ Ẹgbẹ́"
        },
        upload: {
            title: "Gbé Àwòrán Sókè sí Ẹgbẹ́",
            description: "Yan àwọn àwòrán láti pín pẹ̀lú ẹgbẹ́.",
            click: "Tẹ láti yan àwòrán",
            tap: "Fọwọ́ kan láti yan àwòrán",
            format: "PNG, JPG, GIF títí dé 60MB",
            share: "A óò pín gẹ́gẹ́ bí {username}",
            uploaded: "a ti gbé sókè",
            choose: "Yan Òmíràn",
            change: "Yí Àwòrán Padà",
            uploading: "Ń gbé sókè",
            upload: "Gbé Àwọn Àwòrán Sókè",
            shareImg: "Pín Àwòrán",
            sharee: "Pín",
        },
        groupList: {
            noShared: "A kò tíì pín àwòrán kankan",
            noSharedDesc: "Gbé àwòrán sókè láti bẹ̀rẹ̀",
            image: "Àwòrán",
            user: "Olùmúlò",
            date: "Ọjọ́",
            size: "Ìwọ̀n",
            actions: "Àwọn Ìṣe",
            shared: "Àwọn Àwòrán Tí A Pín",
            list: "Àtòjọ",
            grid: "Gíríìdì",
        },
        image: {
            shared: "Ẹni tí ó pín",
            download: "Ṣe ìgbàlọ́",
        },
        share: {
            title: "Pín Ẹgbẹ́",
            description: "Pín kóòdù ẹgbẹ́ yìí àti ọ̀rọ̀ aṣínà pẹ̀lú àwọn mìíràn kí wọn lè darapọ̀.",
            groupCode: "Kóòdù Ẹgbẹ́",
            password: "Ọ̀rọ̀ Aṣínà",
            copyCode: "Ṣe Ẹ̀dà Kóòdù",
            copyPassword: "Ṣe Ẹ̀dà Ọ̀rọ̀ Aṣínà",
            copied: "A ti ṣe ẹ̀dà!",
            shareInstructions: "Fi àwọn àlàyé wọ̀nyí ránṣẹ́ sí àwọn ọ̀rẹ́ kí wọn lè darapọ̀ mọ́ ẹgbẹ́ rẹ."
        },
        authRequired: {
            title: "Wọlé tàbí tẹ̀síwájú gẹ́gẹ́ bí àlejò",
            description: "Àwọn yàrá ẹgbẹ́ nílò ó kéré jù ìwọlé àlejò kan. Tẹ̀síwájú gẹ́gẹ́ bí àlejò pẹ̀lú orúkọ olùmúlò PikDB nìkan (50 MB pípín), tàbí wọlé pẹ̀lú àkántí kíkún fún pípín tí kò ní òpin.",
            authButton: "Tẹ̀síwájú pẹ̀lú Ìfọwọ́sí",
            guestButton: "Tẹ̀síwájú gẹ́gẹ́ bí Àlejò",
            redirecting: "Ń darí padà...",
            close: "Padà"
        },
        completeProfile: {
            title: "Parí ìrísí rẹ",
            description: "Yan orúkọ olùmúlò fún Yàrá Ẹgbẹ́. Báyìí ni àwọn mìíràn óò rí ọ.",
            nameLabel: "Orúkọ olùmúlò",
            namePlaceholder: "Tẹ orúkọ olùmúlò rẹ",
            continue: "Tẹ̀síwájú",
            wait: "Jọ̀wọ́ dúró...",
        },
        groupBlocked: {
            title: "A Ti Dín Ààyè Ẹgbẹ́ Kù",
            description: "A ti dín ààyè rẹ sí Yàrá Ẹgbẹ́ kù nítorí ìrúfin òfin. Tí o bá gbàgbọ́ pé àṣìṣe ni, jọ̀wọ́ kàn sí ẹgbẹ́ àtìlẹ́yìn wa láti pèjọ̀bì.",
            contactSupport: "Kàn sí Àtìlẹ́yìn",
            goBack: "Padà"
        }
    },

    // Àwọn ọ̀rọ̀ afikun fún àwọn èròjà yàrá ẹgbẹ́
    extra: {
        groupsList: {
            codeCopied: "A ti ṣe ẹ̀dà kóòdù!",
            codeCopiedDesc: "A ti ṣe ẹ̀dà kóòdù ẹgbẹ́ sí pátákó.",
            groupCode: "Kóòdù Ẹgbẹ́"
        },
        groupUploader: {
            fileTooLarge: "Fáìlì tóbi jù",
            fileTooLargeDesc: "Jọ̀wọ́ yan àwòrán tí ó kéré sí 60MB.",
            successTitle: "A ti gbé àwòrán sókè pẹ̀lú àṣeyọrí!",
            successDescription: "A ti pín {name} pẹ̀lú ẹgbẹ́.",
            failedTitle: "Ìgbé-sókè kùnà",
            failedDescription: "Àṣìṣe kan wà nígbà tí a ń gbé àwòrán rẹ sókè."
        },
        imageUploader: {
            fileTooLarge: "Fáìlì tóbi jù",
            fileTooLargeDesc: "Jọ̀wọ́ yan àwòrán tí ó kéré sí 60MB.",
            readyToSend: "Ṣetán láti ránṣẹ́",
            clickToSelect: "Tẹ láti yan àwòrán láti pín",
            uploaded: "a ti gbé sókè",
            uploading: "Ń gbé sókè...",
            sendImage: "Ránṣẹ́ Àwòrán",
            failedTitle: "Ìgbé-sókè kùnà",
            failedDescription: "Àṣìṣe kan wà nígbà tí a ń gbé àwòrán rẹ sókè."
        },
        imageModal: {
            units: ["Bytes", "KB", "MB", "GB"],
            zeroBytes: "0 Bytes"
        },
        groupImageList: {
            bytes: " bytes",
            you: "Ìwọ",
            image: "Àwòrán"
        },
        groupHeader: {
            namePlaceholder: "Tẹ orúkọ ẹgbẹ́",
            leave: "Lọ"
        },
        groupStats: {
            namePlaceholder: "Tẹ orúkọ ẹgbẹ́",
            created: "A ti ṣẹ̀dá",
            recently: "láìpẹ́"
        },
        shareCode: {
            shareAccess: "Pín Ààyè",
            title: "Pín Ààyè Ẹgbẹ́",
            description: "Pín kóòdù ẹgbẹ́ pẹ̀lú àwọn mìíràn kí wọn lè darapọ̀ mọ́ ẹgbẹ́ rẹ.",
            groupCode: "Kóòdù Ẹgbẹ́",
            copied: "A ti ṣe ẹ̀dà sí pátákó!",
            tip: "Ìmọ̀ràn:",
            tipText: "Pín kóòdù yìí pẹ̀lú àwọn ọ̀rẹ́ kí wọn lè darapọ̀ kí ó sì bẹ̀rẹ̀ pípín àwòrán papọ̀!"
        },
        joinGroup: {
            successTitle: "Ó darapọ̀ mọ́ ẹgbẹ́ pẹ̀lú àṣeyọrí!",
            successDescription: "Kú àbọ̀ sí yàrá ẹgbẹ́.",
            failedTitle: "Ó kùnà láti darapọ̀ mọ́ ẹgbẹ́",
            failedDescription: "Àwọn ìwọ̀nyí tí kò tọ́ tàbí a kò rí ẹgbẹ́.",
            errorTitle: "Àṣìṣe",
            errorDescription: "Ó kùnà láti darapọ̀ mọ́ ẹgbẹ́. Jọ̀wọ́ tún gbìyànjú."
        },
        createGroup: {
            tryAgain: "Jọ̀wọ́ tún gbìyànjú.",
            failedDescription: "Ó kùnà láti ṣẹ̀dá ẹgbẹ́. Jọ̀wọ́ tún gbìyànjú.",
            copiedDescription: "A ti ṣe ẹ̀dà ẹgbẹ́ {type} sí pátákó."
        }
    }
}

export const igGroup = {
    // Ibu page otu
    main: {
        title: "Kekọrịta Foto n'Otu Nzuzo",
        subtitle: "Mepụta otu nzuzo dị mma na koodu na okwuntughe, wee kekọrịta foto na ndị enyi gị.",
        welcome: "Nnọọ,",
        loading: "Na-ebubata..."
    },

    // Kaadị ịmepụta/ịsonyere otu
    cards: {
        create: {
            title: "Mepụta Otu",
            description: "Malite otu ọhụrụ dị mma maka ịkekọrịta foto",
            button: "Mepụta Otu"
        },
        join: {
            title: "Sonyere Otu",
            description: "Tinye koodu na okwuntughe iji sonyere otu dị adị",
            button: "Sonyere Otu"
        }
    },

    // Ngalaba otu gị
    groups: {
        title: "Otu Gị",
        subtitle: "Pịa otu ọ bụla iji gaa n'ihu na-kekọrịta foto",
        noGroups: "O nweghị otu ugbu a. Mepụta ma ọ bụ sonyere otu mbụ gị iji malite.",
        groupRoom: "Ụlọ Otu",
        openChat: "Mepee Nkata",
        remove: "Wepụ Otu",
        removeConfirm: {
            title: "Wepụ Otu",
            description: "Ị ji n'aka na ịchọrọ iwepụ otu a na ndepụta gị? Ị nwere ike isonyeghachi mgbe ọ bụla site na iji koodu otu na okwuntughe.",
            cancel: "Kagbuo",
            confirm: "Wepụ"
        },
        removed: {
            title: "Ewepụla otu",
            description: "Ewepụla otu na ndepụta gị."
        }
    },

    // Isi otu
    header: {
        members: "ndị otu",
        images: "foto",
        upload: "Bulite",
        search: "Chọọ foto ma ọ bụ ndị ọrụ...",
        groupDashboard: "Dashboard Otu"
    },

    // Dashboard otu
    dashboard: {
        loadingGroup: "Na-ebubata otu...",
        invalidGroup: "Otu na-abaghị uru ma ọ bụ jụrụ ohere",
        failedToLoad: "Ọ dara ibubata otu. Na-atụgharị gaa n'ụlọ...",
        noImages: "Foto ndị e kekọrịtara na nkata ga-apụta ebe a"
    },

    // Ọhụụ gallery
    gallery: {
        searchPlaceholder: "Chọọ foto ma ọ bụ ndị ọrụ...",
        noImagesMatch: "O nweghị foto dabara na ọchụchọ gị",
        viewModes: {
            grid: "Ọhụụ Grid",
            list: "Ọhụụ Ndepụta"
        }
    },

    // Sidebar ozi otu
    info: {
        title: "Ozi Otu",
        members: "Ndị Otu",
        groupCode: "Koodu Otu",
        noMembers: "Ahụghị ndị otu",
        joined: "Sonyeere"
    },

    // Omume
    actions: {
        create: "Mepụta",
        join: "Sonyere",
        cancel: "Kagbuo",
        save: "Chekwaa",
        update: "Melite",
        delete: "Hichapụ",
        rename: "Gbanwee aha",
        close: "Mechie",
        back: "Azụ",
        download: "Budata"
    },

    // Ọrụ faịlụ
    file: {
        download: "Budata",
        view: "Lee",
        delete: "Hichapụ",
        share: "Kekọrịta",
        size: "Nha faịlụ",
        type: "Ụdị",
        uploadedBy: "Onye bulitere"
    },

    // Ozi ọnọdụ
    status: {
        uploading: "Na-ebuli...",
        updating: "Na-emelite...",
        loading: "Na-ebubata...",
        success: "Ihe ịga nke ọma",
        error: "Njehie"
    },

    // Modals
    modals: {
        createGroup: {
            title: "Mepụta Otu Ọhụrụ",
            titleSuccess: "Emepụtala Otu nke Ọma!",
            description: "Mepụta otu nzuzo dị mma maka ịkekọrịta foto na ndị enyi.",
            descriptionSuccess: "Kekọrịta ihe nkwado ndị a na ndị ọzọ ka ha nwee ike isonyere otu gị.",
            nameLabel: "Aha Otu",
            namePlaceholder: "Tinye aha otu",
            passwordLabel: "Okwuntughe",
            passwordPlaceholder: "Tinye okwuntughe otu",
            creating: "Na-emepụta...",
            create: "Mepụta Otu",
            successTitle: "Emepụtala otu nke ọma!",
            successDescription: "Kekọrịta koodu na okwuntughe na ndị ọzọ ka ha nwee ike isonyere.",
            groupCode: "Koodu Otu",
            password: "Okwuntughe",
            important: "Dị mkpa:",
            shareNote: "A chọrọ ma koodu ma okwuntughe iji sonyere otu. Jide n'aka na ị kekọrịtara ha abụọ na ndị enyi gị.",
            enterGroup: "Banye n'Otu",
            copied: "e detụrụla!"
        },
        joinGroup: {
            title: "Sonyere Otu Dị Adị",
            description: "Na-esonye dị ka {username}. Tinye koodu otu na okwuntughe iji sonyere.",
            codeLabel: "Koodu Otu",
            codePlaceholder: "Tinye koodu otu mkpụrụedemede 6",
            passwordLabel: "Okwuntughe",
            passwordPlaceholder: "Tinye okwuntughe otu",
            cancel: "Kagbuo",
            joining: "Na-esonye...",
            join: "Sonyere Otu"
        },
        upload: {
            title: "Bulite Foto na Otu",
            description: "Họrọ foto iji kekọrịta na otu.",
            click: "Pịa iji họrọ foto",
            tap: "Metụ iji họrọ foto",
            format: "PNG, JPG, GIF ruo 60MB",
            share: "A ga-ekkekọrịta dị ka {username}",
            uploaded: "e bulitela",
            choose: "Họrọ Nke Ọzọ",
            change: "Gbanwee Foto",
            uploading: "Na-ebuli",
            upload: "Bulite Foto",
            shareImg: "Kekọrịta Foto",
            sharee: "Kekọrịta",
        },
        groupList: {
            noShared: "E nweghị foto e kekọrịtara",
            noSharedDesc: "Bulite foto iji malite",
            image: "Foto",
            user: "Onye ọrụ",
            date: "Ụbọchị",
            size: "Nha",
            actions: "Omume",
            shared: "Foto Ndị E Kekọrịtara",
            list: "Ndepụta",
            grid: "Grid",
        },
        image: {
            shared: "Onye kekọrịtara",
            download: "Budata",
        },
        share: {
            title: "Kekọrịta Otu",
            description: "Kekọrịta koodu otu a na okwuntughe na ndị ọzọ ka ha nwee ike isonyere.",
            groupCode: "Koodu Otu",
            password: "Okwuntughe",
            copyCode: "Detụ Koodu",
            copyPassword: "Detụ Okwuntughe",
            copied: "E detụrụla!",
            shareInstructions: "Ziga ndị enyi ihe ndị a ka ha nwee ike isonyere otu gị."
        },
        authRequired: {
            title: "Banye ma ọ bụ gaa n'ihu dị ka ọbịa",
            description: "Ụlọ otu chọrọ opekata mpe nbanye ọbịa. Gaa n'ihu dị ka ọbịa na aha ọrụ PikDB naanị (50 MB ekekọrịtara), ma ọ bụ banye na akaụntụ zuru oke maka ịkekọrịta na-enweghị oke.",
            authButton: "Gaa n'ihu na Nkwenye",
            guestButton: "Gaa n'ihu dị ka Ọbịa",
            redirecting: "Na-atụgharị...",
            close: "Laghachi"
        },
        completeProfile: {
            title: "Mechaa profaịlụ gị",
            description: "Họrọ aha ọrụ maka Ụlọ Otu. Otú a ka ndị ọzọ ga-ahụ gị.",
            nameLabel: "Aha ọrụ",
            namePlaceholder: "Tinye aha ọrụ gị",
            continue: "Gaa n'ihu",
            wait: "Biko chere...",
        },
        groupBlocked: {
            title: "Amachibidoro Ohere Otu",
            description: "Amachibidoro ohere gị na Ụlọ Otu n'ihi imebi iwu. Ọ bụrụ na ị chere na nke a bụ njehie, biko kpọtụrụ ndị nkwado anyị ka ị rịọ arịrịọ.",
            contactSupport: "Kpọtụrụ Nkwado",
            goBack: "Laghachi"
        }
    },

    // Okwu ndị ọzọ maka akụkụ ụlọ otu
    extra: {
        groupsList: {
            codeCopied: "E detụrụla koodu!",
            codeCopiedDesc: "E detụrụla koodu otu na clipboard.",
            groupCode: "Koodu Otu"
        },
        groupUploader: {
            fileTooLarge: "Faịlụ buru oke ibu",
            fileTooLargeDesc: "Biko họrọ foto dị n'okpuru 60MB.",
            successTitle: "E bulitela foto nke ọma!",
            successDescription: "E kekọrịtabeghị {name} na otu.",
            failedTitle: "Ibulite dara",
            failedDescription: "Enwere njehie mgbe a na-ebuli foto gị."
        },
        imageUploader: {
            fileTooLarge: "Faịlụ buru oke ibu",
            fileTooLargeDesc: "Biko họrọ foto dị n'okpuru 60MB.",
            readyToSend: "Dị njikere iziga",
            clickToSelect: "Pịa iji họrọ foto ịkekọrịta",
            uploaded: "e bulitela",
            uploading: "Na-ebuli...",
            sendImage: "Ziga Foto",
            failedTitle: "Ibulite dara",
            failedDescription: "Enwere njehie mgbe a na-ebuli foto gị."
        },
        imageModal: {
            units: ["Bytes", "KB", "MB", "GB"],
            zeroBytes: "0 Bytes"
        },
        groupImageList: {
            bytes: " bytes",
            you: "Gị",
            image: "Foto"
        },
        groupHeader: {
            namePlaceholder: "Tinye aha otu",
            leave: "Hapụ"
        },
        groupStats: {
            namePlaceholder: "Tinye aha otu",
            created: "Emepụtara",
            recently: "na nso nso a"
        },
        shareCode: {
            shareAccess: "Kekọrịta Ohere",
            title: "Kekọrịta Ohere Otu",
            description: "Kekọrịta koodu otu na ndị ọzọ ka ha nwee ike isonyere otu gị.",
            groupCode: "Koodu Otu",
            copied: "E detụrụla na clipboard!",
            tip: "Ndụmọdụ:",
            tipText: "Kekọrịta koodu a na ndị enyi ka ha nwee ike isonyere ma bido ịkekọrịta foto ọnụ!"
        },
        joinGroup: {
            successTitle: "E sonyeela otu nke ọma!",
            successDescription: "Nnọọ n'ụlọ otu.",
            failedTitle: "Ịsonyere otu dara",
            failedDescription: "Ihe nkwado na-abaghị uru ma ọ bụ ahụghị otu.",
            errorTitle: "Njehie",
            errorDescription: "Ịsonyere otu dara. Biko nwaa ọzọ."
        },
        createGroup: {
            tryAgain: "Biko nwaa ọzọ.",
            failedDescription: "Ịmepụta otu dara. Biko nwaa ọzọ.",
            copiedDescription: "E detụrụla otu {type} na clipboard."
        }
    }
}

export const mkGroup = {
    // Главна страница на групата
    main: {
        title: "Споделувајте слики во приватни групи",
        subtitle: "Создадете безбедна приватна група со код и лозинка, а потоа споделувајте слики со вашите пријатели.",
        welcome: "Добредојдовте,",
        loading: "Се вчитува..."
    },

    // Картички за создавање/приклучување
    cards: {
        create: {
            title: "Создади група",
            description: "Започнете нова безбедна група за споделување слики",
            button: "Создади група"
        },
        join: {
            title: "Приклучи се на група",
            description: "Внесете код и лозинка за да се приклучите на постоечка група",
            button: "Приклучи се на група"
        }
    },

    // Секција ваши групи
    groups: {
        title: "Ваши групи",
        subtitle: "Кликнете на било која група за да продолжите со споделување слики",
        noGroups: "Сè уште нема групи. Создадете или приклучете се на вашата прва група за да започнете.",
        groupRoom: "Групна соба",
        openChat: "Отвори разговор",
        remove: "Отстрани група",
        removeConfirm: {
            title: "Отстрани група",
            description: "Дали сте сигурни дека сакате да ја отстраните оваа група од вашата листа? Секогаш можете повторно да се приклучите подоцна со кодот и лозинката на групата.",
            cancel: "Откажи",
            confirm: "Отстрани"
        },
        removed: {
            title: "Групата е отстранета",
            description: "Групата е отстранета од вашата листа."
        }
    },

    // Заглавие на групата
    header: {
        members: "членови",
        images: "слики",
        upload: "Прикачи",
        search: "Пребарувај слики или корисници...",
        groupDashboard: "Контролна табла на групата"
    },

    // Контролна табла на групата
    dashboard: {
        loadingGroup: "Се вчитува групата...",
        invalidGroup: "Неважечка група или пристапот е одбиен",
        failedToLoad: "Неуспешно вчитување на групата. Се пренасочува кон почетна...",
        noImages: "Сликите споделени во разговорот ќе се појават тука"
    },

    // Преглед на галерија
    gallery: {
        searchPlaceholder: "Пребарувај слики или корисници...",
        noImagesMatch: "Нема слики кои одговараат на вашето пребарување",
        viewModes: {
            grid: "Мрежен преглед",
            list: "Преглед на листа"
        }
    },

    // Странична лента со информации за групата
    info: {
        title: "Информации за групата",
        members: "Членови",
        groupCode: "Код на групата",
        noMembers: "Не се пронајдени членови",
        joined: "Приклучен"
    },

    // Акции
    actions: {
        create: "Создади",
        join: "Приклучи се",
        cancel: "Откажи",
        save: "Зачувај",
        update: "Ажурирај",
        delete: "Избриши",
        rename: "Преименувај",
        close: "Затвори",
        back: "Назад",
        download: "Преземи"
    },

    // Операции со датотеки
    file: {
        download: "Преземи",
        view: "Погледни",
        delete: "Избриши",
        share: "Сподели",
        size: "Големина на датотеката",
        type: "Тип",
        uploadedBy: "Прикачено од"
    },

    // Статусни пораки
    status: {
        uploading: "Се прикачува...",
        updating: "Се ажурира...",
        loading: "Се вчитува...",
        success: "Успешно",
        error: "Грешка"
    },

    // Модални прозорци
    modals: {
        createGroup: {
            title: "Создади нова група",
            titleSuccess: "Групата е успешно создадена!",
            description: "Создадете безбедна приватна група за споделување слики со пријатели.",
            descriptionSuccess: "Споделете ги овие акредитиви со другите за да можат да се приклучат на вашата група.",
            nameLabel: "Име на групата",
            namePlaceholder: "Внесете име на групата",
            passwordLabel: "Лозинка",
            passwordPlaceholder: "Внесете лозинка на групата",
            creating: "Се создава...",
            create: "Создади група",
            successTitle: "Групата е успешно создадена!",
            successDescription: "Споделете го кодот и лозинката со другите за да можат да се приклучат.",
            groupCode: "Код на групата",
            password: "Лозинка",
            important: "Важно:",
            shareNote: "И кодот и лозинката се потребни за приклучување на групата. Осигурајте се дека ќе ги споделите и двете со вашите пријатели.",
            enterGroup: "Влези во групата",
            copied: "копирано!"
        },
        joinGroup: {
            title: "Приклучи се на постоечка група",
            description: "Се приклучувате како {username}. Внесете го кодот и лозинката на групата за да се приклучите.",
            codeLabel: "Код на групата",
            codePlaceholder: "Внесете 6-карактерен код на групата",
            passwordLabel: "Лозинка",
            passwordPlaceholder: "Внесете лозинка на групата",
            cancel: "Откажи",
            joining: "Се приклучува...",
            join: "Приклучи се на група"
        },
        upload: {
            title: "Прикачи слика во групата",
            description: "Изберете слики за споделување со групата.",
            click: "Кликнете за да изберете слика",
            tap: "Допрете за да изберете слика",
            format: "PNG, JPG, GIF до 60MB",
            share: "Ќе биде споделена како {username}",
            uploaded: "прикачено",
            choose: "Избери друга",
            change: "Промени слика",
            uploading: "Се прикачува",
            upload: "Прикачи слики",
            shareImg: "Сподели слика",
            sharee: "Сподели",
        },
        groupList: {
            noShared: "Сè уште нема споделени слики",
            noSharedDesc: "Прикачете слика за да започнете",
            image: "Слика",
            user: "Корисник",
            date: "Датум",
            size: "Големина",
            actions: "Акции",
            shared: "Споделени слики",
            list: "Листа",
            grid: "Мрежа",
        },
        image: {
            shared: "Споделена од",
            download: "Преземи",
        },
        share: {
            title: "Сподели група",
            description: "Споделете го овој код на групата и лозинка со другите за да можат да се приклучат.",
            groupCode: "Код на групата",
            password: "Лозинка",
            copyCode: "Копирај код",
            copyPassword: "Копирај лозинка",
            copied: "Копирано!",
            shareInstructions: "Испратете ги овие детали на пријателите за да можат да се приклучат на вашата група."
        },
        authRequired: {
            title: "Најавете се или продолжете како гостин",
            description: "Групните соби бараат најмалку гостинска најава. Продолжете како гостин само со корисничко име на PikDB (50 MB споделување) или најавете се со целосна сметка за неограничено споделување.",
            authButton: "Продолжи со автентикација",
            guestButton: "Продолжи како гостин",
            redirecting: "Се пренасочува...",
            close: "Врати се"
        },
        completeProfile: {
            title: "Комплетирајте го вашиот профил",
            description: "Изберете корисничко име за Групната соба. Така ќе ве гледаат другите.",
            nameLabel: "Корисничко име",
            namePlaceholder: "Внесете го вашето корисничко име",
            continue: "Продолжи",
            wait: "Почекајте...",
        },
        groupBlocked: {
            title: "Пристапот до групата е ограничен",
            description: "Вашиот пристап до Групната соба е ограничен поради прекршување на политиката. Ако сметате дека ова е грешка, контактирајте го нашиот тим за поддршка за жалба.",
            contactSupport: "Контактирајте поддршка",
            goBack: "Врати се"
        }
    },

    // Дополнителни низи за компоненти на групната соба
    extra: {
        groupsList: {
            codeCopied: "Кодот е копиран!",
            codeCopiedDesc: "Кодот на групата е копиран во таблата со исечоци.",
            groupCode: "Код на групата"
        },
        groupUploader: {
            fileTooLarge: "Датотеката е преголема",
            fileTooLargeDesc: "Ве молиме изберете слика под 60MB.",
            successTitle: "Сликата е успешно прикачена!",
            successDescription: "{name} е споделена со групата.",
            failedTitle: "Прикачувањето не успеа",
            failedDescription: "Настана грешка при прикачување на вашата слика."
        },
        imageUploader: {
            fileTooLarge: "Датотеката е преголема",
            fileTooLargeDesc: "Ве молиме изберете слика под 60MB.",
            readyToSend: "Подготвено за испраќање",
            clickToSelect: "Кликнете за да изберете слика за споделување",
            uploaded: "прикачено",
            uploading: "Се прикачува...",
            sendImage: "Испрати слика",
            failedTitle: "Прикачувањето не успеа",
            failedDescription: "Настана грешка при прикачување на вашата слика."
        },
        imageModal: {
            units: ["Бајти", "KB", "MB", "GB"],
            zeroBytes: "0 Бајти"
        },
        groupImageList: {
            bytes: " бајти",
            you: "Вие",
            image: "Слика"
        },
        groupHeader: {
            namePlaceholder: "Внесете име на групата",
            leave: "Напушти"
        },
        groupStats: {
            namePlaceholder: "Внесете име на групата",
            created: "Создадено",
            recently: "неодамна"
        },
        shareCode: {
            shareAccess: "Сподели пристап",
            title: "Сподели пристап до групата",
            description: "Споделете го кодот на групата со другите за да можат да се приклучат на вашата група.",
            groupCode: "Код на групата",
            copied: "Копирано во таблата со исечоци!",
            tip: "Совет:",
            tipText: "Споделете го овој код со пријателите за да можат да се приклучат и заедно да споделуваат слики!"
        },
        joinGroup: {
            successTitle: "Успешно се приклучивте на групата!",
            successDescription: "Добредојдовте во групната соба.",
            failedTitle: "Неуспешно приклучување на групата",
            failedDescription: "Неважечки акредитиви или групата не е пронајдена.",
            errorTitle: "Грешка",
            errorDescription: "Неуспешно приклучување на групата. Ве молиме обидете се повторно."
        },
        createGroup: {
            tryAgain: "Ве молиме обидете се повторно.",
            failedDescription: "Неуспешно создавање на групата. Ве молиме обидете се повторно.",
            copiedDescription: "Групата {type} е копирана во таблата со исечоци."
        }
    }
}

export const sqGroup = {
    // Faqja kryesore e grupit
    main: {
        title: "Ndani imazhe në grupe private",
        subtitle: "Krijoni një grup privat të sigurt me kod dhe fjalëkalim, pastaj ndani imazhe me miqtë tuaj.",
        welcome: "Mirë se vini,",
        loading: "Duke u ngarkuar..."
    },

    // Kartat e krijimit/bashkimit të grupit
    cards: {
        create: {
            title: "Krijo një grup",
            description: "Filloni një grup të ri të sigurt për ndarjen e imazheve",
            button: "Krijo grup"
        },
        join: {
            title: "Bashkohu me një grup",
            description: "Vendosni kodin dhe fjalëkalimin për t'u bashkuar me një grup ekzistues",
            button: "Bashkohu me grupin"
        }
    },

    // Seksioni i grupeve tuaja
    groups: {
        title: "Grupet tuaja",
        subtitle: "Klikoni në çdo grup për të vazhduar ndarjen e imazheve",
        noGroups: "Ende nuk ka grupe. Krijoni ose bashkohuni me grupin tuaj të parë për të filluar.",
        groupRoom: "Dhoma e grupit",
        openChat: "Hap bisedën",
        remove: "Hiq grupin",
        removeConfirm: {
            title: "Hiq grupin",
            description: "Jeni i sigurt që dëshironi ta hiqni këtë grup nga lista juaj? Gjithmonë mund të ribashkoheni më vonë duke përdorur kodin dhe fjalëkalimin e grupit.",
            cancel: "Anulo",
            confirm: "Hiq"
        },
        removed: {
            title: "Grupi u hoq",
            description: "Grupi është hequr nga lista juaj."
        }
    },

    // Kreu i grupit
    header: {
        members: "anëtarë",
        images: "imazhe",
        upload: "Ngarko",
        search: "Kërko imazhe ose përdorues...",
        groupDashboard: "Paneli i grupit"
    },

    // Paneli i grupit
    dashboard: {
        loadingGroup: "Duke u ngarkuar grupi...",
        invalidGroup: "Grup i pavlefshëm ose qasja u refuzua",
        failedToLoad: "Dështoi ngarkimi i grupit. Duke u ridrejtuar në kryefaqe...",
        noImages: "Imazhet e ndara në bisedë do të shfaqen këtu"
    },

    // Pamja e galerisë
    gallery: {
        searchPlaceholder: "Kërko imazhe ose përdorues...",
        noImagesMatch: "Asnjë imazh nuk përputhet me kërkimin tuaj",
        viewModes: {
            grid: "Pamja rrjet",
            list: "Pamja listë"
        }
    },

    // Shiriti anësor i informacionit të grupit
    info: {
        title: "Informacioni i grupit",
        members: "Anëtarët",
        groupCode: "Kodi i grupit",
        noMembers: "Nuk u gjet asnjë anëtar",
        joined: "U bashkua"
    },

    // Veprimet
    actions: {
        create: "Krijo",
        join: "Bashkohu",
        cancel: "Anulo",
        save: "Ruaj",
        update: "Përditëso",
        delete: "Fshi",
        rename: "Riemërto",
        close: "Mbyll",
        back: "Prapa",
        download: "Shkarko"
    },

    // Operacionet e skedarëve
    file: {
        download: "Shkarko",
        view: "Shiko",
        delete: "Fshi",
        share: "Ndaj",
        size: "Madhësia e skedarit",
        type: "Lloji",
        uploadedBy: "Ngarkuar nga"
    },

    // Mesazhet e statusit
    status: {
        uploading: "Duke u ngarkuar...",
        updating: "Duke u përditësuar...",
        loading: "Duke u ngarkuar...",
        success: "Sukses",
        error: "Gabim"
    },

    // Dialogët
    modals: {
        createGroup: {
            title: "Krijo grup të ri",
            titleSuccess: "Grupi u krijua me sukses!",
            description: "Krijoni një grup privat të sigurt për ndarjen e imazheve me miqtë.",
            descriptionSuccess: "Ndani këto kredenciale me të tjerët që të mund të bashkohen me grupin tuaj.",
            nameLabel: "Emri i grupit",
            namePlaceholder: "Vendosni emrin e grupit",
            passwordLabel: "Fjalëkalimi",
            passwordPlaceholder: "Vendosni fjalëkalimin e grupit",
            creating: "Duke krijuar...",
            create: "Krijo grup",
            successTitle: "Grupi u krijua me sukses!",
            successDescription: "Ndani kodin dhe fjalëkalimin me të tjerët që të mund të bashkohen.",
            groupCode: "Kodi i grupit",
            password: "Fjalëkalimi",
            important: "E rëndësishme:",
            shareNote: "Si kodi ashtu edhe fjalëkalimi janë të nevojshme për t'u bashkuar me grupin. Sigurohuni që t'i ndani të dyja me miqtë tuaj.",
            enterGroup: "Hyr në grup",
            copied: "u kopjua!"
        },
        joinGroup: {
            title: "Bashkohu me një grup ekzistues",
            description: "Duke u bashkuar si {username}. Vendosni kodin dhe fjalëkalimin e grupit për t'u bashkuar.",
            codeLabel: "Kodi i grupit",
            codePlaceholder: "Vendosni kodin 6-shifror të grupit",
            passwordLabel: "Fjalëkalimi",
            passwordPlaceholder: "Vendosni fjalëkalimin e grupit",
            cancel: "Anulo",
            joining: "Duke u bashkuar...",
            join: "Bashkohu me grupin"
        },
        upload: {
            title: "Ngarko imazh në grup",
            description: "Zgjidhni imazhe për t'i ndarë me grupin.",
            click: "Klikoni për të zgjedhur një imazh",
            tap: "Prekni për të zgjedhur imazhin",
            format: "PNG, JPG, GIF deri në 60MB",
            share: "Do të ndahet si {username}",
            uploaded: "u ngarkua",
            choose: "Zgjidh tjetër",
            change: "Ndrysho imazhin",
            uploading: "Duke u ngarkuar",
            upload: "Ngarko imazhe",
            shareImg: "Ndaj imazhin",
            sharee: "Ndaj",
        },
        groupList: {
            noShared: "Ende nuk janë ndarë imazhe",
            noSharedDesc: "Ngarkoni një imazh për të filluar",
            image: "Imazh",
            user: "Përdorues",
            date: "Data",
            size: "Madhësia",
            actions: "Veprimet",
            shared: "Imazhet e ndara",
            list: "Lista",
            grid: "Rrjeti",
        },
        image: {
            shared: "Ndarë nga",
            download: "Shkarko",
        },
        share: {
            title: "Ndaj grupin",
            description: "Ndani këtë kod dhe fjalëkalim të grupit me të tjerët që të mund të bashkohen.",
            groupCode: "Kodi i grupit",
            password: "Fjalëkalimi",
            copyCode: "Kopjo kodin",
            copyPassword: "Kopjo fjalëkalimin",
            copied: "U kopjua!",
            shareInstructions: "Dërgoni këto detaje miqve që të mund të bashkohen me grupin tuaj."
        },
        authRequired: {
            title: "Hyni ose vazhdoni si mysafir",
            description: "Dhomat e grupit kërkojnë të paktën një hyrje si mysafir. Vazhdoni si mysafir vetëm me emrin e përdoruesit PikDB (50 MB të ndara) ose hyni me një llogari të plotë për ndarje të pakufizuar.",
            authButton: "Vazhdo me autentikim",
            guestButton: "Vazhdo si mysafir",
            redirecting: "Duke u ridrejtuar...",
            close: "Kthehu prapa"
        },
        completeProfile: {
            title: "Plotësoni profilin tuaj",
            description: "Zgjidhni një emër përdoruesi për Dhomën e Grupit. Kështu do t'ju shohin të tjerët.",
            nameLabel: "Emri i përdoruesit",
            namePlaceholder: "Vendosni emrin tuaj të përdoruesit",
            continue: "Vazhdo",
            wait: "Ju lutem prisni...",
        },
        groupBlocked: {
            title: "Qasja në grup është e kufizuar",
            description: "Qasja juaj në Dhomën e Grupit është kufizuar për shkak të shkeljes së politikës. Nëse besoni se kjo është gabim, ju lutem kontaktoni ekipin tonë të mbështetjes për ankimim.",
            contactSupport: "Kontakto mbështetjen",
            goBack: "Kthehu prapa"
        }
    },

    // Vargjet shtesë për komponentët e dhomës së grupit
    extra: {
        groupsList: {
            codeCopied: "Kodi u kopjua!",
            codeCopiedDesc: "Kodi i grupit është kopjuar në kujtesën e fragmenteve.",
            groupCode: "Kodi i grupit"
        },
        groupUploader: {
            fileTooLarge: "Skedari është shumë i madh",
            fileTooLargeDesc: "Ju lutem zgjidhni një imazh nën 60MB.",
            successTitle: "Imazhi u ngarkua me sukses!",
            successDescription: "{name} është ndarë me grupin.",
            failedTitle: "Ngarkimi dështoi",
            failedDescription: "Ndodhi një gabim gjatë ngarkimit të imazhit tuaj."
        },
        imageUploader: {
            fileTooLarge: "Skedari është shumë i madh",
            fileTooLargeDesc: "Ju lutem zgjidhni një imazh nën 60MB.",
            readyToSend: "Gati për dërgim",
            clickToSelect: "Klikoni për të zgjedhur një imazh për ndarje",
            uploaded: "u ngarkua",
            uploading: "Duke u ngarkuar...",
            sendImage: "Dërgo imazhin",
            failedTitle: "Ngarkimi dështoi",
            failedDescription: "Ndodhi një gabim gjatë ngarkimit të imazhit tuaj."
        },
        imageModal: {
            units: ["Bajte", "KB", "MB", "GB"],
            zeroBytes: "0 Bajte"
        },
        groupImageList: {
            bytes: " bajte",
            you: "Ju",
            image: "Imazh"
        },
        groupHeader: {
            namePlaceholder: "Vendosni emrin e grupit",
            leave: "Dil"
        },
        groupStats: {
            namePlaceholder: "Vendosni emrin e grupit",
            created: "Krijuar",
            recently: "kohët e fundit"
        },
        shareCode: {
            shareAccess: "Ndaj qasjen",
            title: "Ndaj qasjen në grup",
            description: "Ndani kodin e grupit me të tjerët që të mund të bashkohen me grupin tuaj.",
            groupCode: "Kodi i grupit",
            copied: "U kopjua në kujtesën e fragmenteve!",
            tip: "Këshillë:",
            tipText: "Ndani këtë kod me miqtë që të mund të bashkohen dhe të fillojnë të ndajnë imazhe së bashku!"
        },
        joinGroup: {
            successTitle: "U bashkuat me sukses në grup!",
            successDescription: "Mirë se vini në dhomën e grupit.",
            failedTitle: "Dështoi bashkimi me grupin",
            failedDescription: "Kredenciale të pavlefshme ose grupi nuk u gjet.",
            errorTitle: "Gabim",
            errorDescription: "Dështoi bashkimi me grupin. Ju lutem provoni përsëri."
        },
        createGroup: {
            tryAgain: "Ju lutem provoni përsëri.",
            failedDescription: "Dështoi krijimi i grupit. Ju lutem provoni përsëri.",
            copiedDescription: "Grupi {type} është kopjuar në kujtesën e fragmenteve."
        }
    }
}

export const urGroup = {
    // مین گروپ صفحہ
    main: {
        title: "نجی گروپس میں تصاویر شیئر کریں",
        subtitle: "کوڈ اور پاس ورڈ کے ساتھ محفوظ نجی گروپ بنائیں، پھر اپنے دوستوں کے ساتھ تصاویر شیئر کریں۔",
        welcome: "خوش آمدید،",
        loading: "لوڈ ہو رہا ہے..."
    },

    // گروپ بنانے/شامل ہونے کے کارڈز
    cards: {
        create: {
            title: "گروپ بنائیں",
            description: "تصاویر شیئر کرنے کے لیے نیا محفوظ گروپ شروع کریں",
            button: "گروپ بنائیں"
        },
        join: {
            title: "گروپ میں شامل ہوں",
            description: "موجودہ گروپ میں شامل ہونے کے لیے کوڈ اور پاس ورڈ درج کریں",
            button: "گروپ میں شامل ہوں"
        }
    },

    // آپ کے گروپس سیکشن
    groups: {
        title: "آپ کے گروپس",
        subtitle: "تصاویر شیئر کرنا جاری رکھنے کے لیے کسی بھی گروپ پر کلک کریں",
        noGroups: "ابھی تک کوئی گروپ نہیں۔ شروع کرنے کے لیے اپنا پہلا گروپ بنائیں یا شامل ہوں۔",
        groupRoom: "گروپ روم",
        openChat: "چیٹ کھولیں",
        remove: "گروپ ہٹائیں",
        removeConfirm: {
            title: "گروپ ہٹائیں",
            description: "کیا آپ واقعی اس گروپ کو اپنی فہرست سے ہٹانا چاہتے ہیں؟ آپ گروپ کوڈ اور پاس ورڈ استعمال کر کے بعد میں دوبارہ شامل ہو سکتے ہیں۔",
            cancel: "منسوخ کریں",
            confirm: "ہٹائیں"
        },
        removed: {
            title: "گروپ ہٹا دیا گیا",
            description: "گروپ آپ کی فہرست سے ہٹا دیا گیا ہے۔"
        }
    },

    // گروپ ہیڈر
    header: {
        members: "اراکین",
        images: "تصاویر",
        upload: "اپ لوڈ",
        search: "تصاویر یا صارفین تلاش کریں...",
        groupDashboard: "گروپ ڈیش بورڈ"
    },

    // گروپ ڈیش بورڈ
    dashboard: {
        loadingGroup: "گروپ لوڈ ہو رہا ہے...",
        invalidGroup: "غلط گروپ یا رسائی مسترد",
        failedToLoad: "گروپ لوڈ کرنے میں ناکام۔ ہوم پر بھیجا جا رہا ہے...",
        noImages: "چیٹ میں شیئر کی گئی تصاویر یہاں دکھائی دیں گی"
    },

    // گیلری ویو
    gallery: {
        searchPlaceholder: "تصاویر یا صارفین تلاش کریں...",
        noImagesMatch: "آپ کی تلاش سے کوئی تصاویر مماثل نہیں",
        viewModes: {
            grid: "گرڈ ویو",
            list: "فہرست ویو"
        }
    },

    // گروپ معلومات سائڈبار
    info: {
        title: "گروپ معلومات",
        members: "اراکین",
        groupCode: "گروپ کوڈ",
        noMembers: "کوئی اراکین نہیں ملے",
        joined: "شامل ہوئے"
    },

    // اعمال
    actions: {
        create: "بنائیں",
        join: "شامل ہوں",
        cancel: "منسوخ کریں",
        save: "محفوظ کریں",
        update: "اپ ڈیٹ",
        delete: "حذف کریں",
        rename: "نام تبدیل کریں",
        close: "بند کریں",
        back: "واپس",
        download: "ڈاؤن لوڈ"
    },

    // فائل آپریشنز
    file: {
        download: "ڈاؤن لوڈ",
        view: "دیکھیں",
        delete: "حذف کریں",
        share: "شیئر کریں",
        size: "فائل سائز",
        type: "قسم",
        uploadedBy: "اپ لوڈ کرنے والا"
    },

    // اسٹیٹس پیغامات
    status: {
        uploading: "اپ لوڈ ہو رہا ہے...",
        updating: "اپ ڈیٹ ہو رہا ہے...",
        loading: "لوڈ ہو رہا ہے...",
        success: "کامیابی",
        error: "خرابی"
    },

    // موڈلز
    modals: {
        createGroup: {
            title: "نیا گروپ بنائیں",
            titleSuccess: "گروپ کامیابی سے بن گیا!",
            description: "دوستوں کے ساتھ تصاویر شیئر کرنے کے لیے محفوظ نجی گروپ بنائیں۔",
            descriptionSuccess: "دوسروں کے ساتھ یہ اسناد شیئر کریں تاکہ وہ آپ کے گروپ میں شامل ہو سکیں۔",
            nameLabel: "گروپ کا نام",
            namePlaceholder: "گروپ کا نام درج کریں",
            passwordLabel: "پاس ورڈ",
            passwordPlaceholder: "گروپ کا پاس ورڈ درج کریں",
            creating: "بنایا جا رہا ہے...",
            create: "گروپ بنائیں",
            successTitle: "گروپ کامیابی سے بن گیا!",
            successDescription: "دوسروں کو شامل ہونے کے لیے کوڈ اور پاس ورڈ شیئر کریں۔",
            groupCode: "گروپ کوڈ",
            password: "پاس ورڈ",
            important: "اہم:",
            shareNote: "گروپ میں شامل ہونے کے لیے کوڈ اور پاس ورڈ دونوں ضروری ہیں۔ یقینی بنائیں کہ آپ دونوں اپنے دوستوں کے ساتھ شیئر کریں۔",
            enterGroup: "گروپ میں داخل ہوں",
            copied: "کاپی ہو گیا!"
        },
        joinGroup: {
            title: "موجودہ گروپ میں شامل ہوں",
            description: "{username} کے طور پر شامل ہو رہے ہیں۔ شامل ہونے کے لیے گروپ کوڈ اور پاس ورڈ درج کریں۔",
            codeLabel: "گروپ کوڈ",
            codePlaceholder: "6 حروف کا گروپ کوڈ درج کریں",
            passwordLabel: "پاس ورڈ",
            passwordPlaceholder: "گروپ کا پاس ورڈ درج کریں",
            cancel: "منسوخ کریں",
            joining: "شامل ہو رہے ہیں...",
            join: "گروپ میں شامل ہوں"
        },
        upload: {
            title: "گروپ میں تصویر اپ لوڈ کریں",
            description: "گروپ کے ساتھ شیئر کرنے کے لیے تصاویر منتخب کریں۔",
            click: "تصویر منتخب کرنے کے لیے کلک کریں",
            tap: "تصویر منتخب کرنے کے لیے ٹیپ کریں",
            format: "PNG, JPG, GIF 60MB تک",
            share: "{username} کے طور پر شیئر کی جائے گی",
            uploaded: "اپ لوڈ ہو گئی",
            choose: "دوسری منتخب کریں",
            change: "تصویر تبدیل کریں",
            uploading: "اپ لوڈ ہو رہی ہے",
            upload: "تصاویر اپ لوڈ کریں",
            shareImg: "تصویر شیئر کریں",
            sharee: "شیئر",
        },
        groupList: {
            noShared: "ابھی تک کوئی تصاویر شیئر نہیں ہوئیں",
            noSharedDesc: "شروع کرنے کے لیے تصویر اپ لوڈ کریں",
            image: "تصویر",
            user: "صارف",
            date: "تاریخ",
            size: "سائز",
            actions: "اعمال",
            shared: "شیئر کی گئی تصاویر",
            list: "فہرست",
            grid: "گرڈ",
        },
        image: {
            shared: "شیئر کرنے والا",
            download: "ڈاؤن لوڈ",
        },
        share: {
            title: "گروپ شیئر کریں",
            description: "دوسروں کو شامل ہونے کے لیے یہ گروپ کوڈ اور پاس ورڈ شیئر کریں۔",
            groupCode: "گروپ کوڈ",
            password: "پاس ورڈ",
            copyCode: "کوڈ کاپی کریں",
            copyPassword: "پاس ورڈ کاپی کریں",
            copied: "کاپی ہو گیا!",
            shareInstructions: "اپنے گروپ میں شامل ہونے کے لیے یہ تفصیلات دوستوں کو بھیجیں۔"
        },
        authRequired: {
            title: "سائن ان کریں یا مہمان کے طور پر جاری رکھیں",
            description: "گروپ رومز کے لیے کم از کم ایک مہمان لاگ ان ضروری ہے۔ صرف PikDB صارف نام کے ساتھ مہمان کے طور پر جاری رکھیں (50 MB شیئر) یا لامحدود شیئرنگ کے لیے مکمل اکاؤنٹ سے سائن ان کریں۔",
            authButton: "تصدیق کے ساتھ جاری رکھیں",
            guestButton: "مہمان کے طور پر جاری رکھیں",
            redirecting: "بھیجا جا رہا ہے...",
            close: "واپس جائیں"
        },
        completeProfile: {
            title: "اپنا پروفائل مکمل کریں",
            description: "گروپ روم کے لیے صارف نام منتخب کریں۔ دوسرے آپ کو اس طرح دیکھیں گے۔",
            nameLabel: "صارف نام",
            namePlaceholder: "اپنا صارف نام درج کریں",
            continue: "جاری رکھیں",
            wait: "براہ کرم انتظار کریں...",
        },
        groupBlocked: {
            title: "گروپ رسائی محدود",
            description: "پالیسی کی خلاف ورزی کی وجہ سے گروپ روم تک آپ کی رسائی محدود کر دی گئی ہے۔ اگر آپ سمجھتے ہیں کہ یہ غلطی ہے، تو اپیل کے لیے ہماری سپورٹ ٹیم سے رابطہ کریں۔",
            contactSupport: "سپورٹ سے رابطہ کریں",
            goBack: "واپس جائیں"
        }
    },

    // گروپ روم اجزاء کے لیے اضافی سٹرنگز
    extra: {
        groupsList: {
            codeCopied: "کوڈ کاپی ہو گیا!",
            codeCopiedDesc: "گروپ کوڈ کلپ بورڈ پر کاپی کر دیا گیا ہے۔",
            groupCode: "گروپ کوڈ"
        },
        groupUploader: {
            fileTooLarge: "فائل بہت بڑی ہے",
            fileTooLargeDesc: "براہ کرم 60MB سے کم تصویر منتخب کریں۔",
            successTitle: "تصویر کامیابی سے اپ لوڈ ہو گئی!",
            successDescription: "{name} گروپ کے ساتھ شیئر کر دی گئی ہے۔",
            failedTitle: "اپ لوڈ ناکام",
            failedDescription: "آپ کی تصویر اپ لوڈ کرنے میں خرابی آئی۔"
        },
        imageUploader: {
            fileTooLarge: "فائل بہت بڑی ہے",
            fileTooLargeDesc: "براہ کرم 60MB سے کم تصویر منتخب کریں۔",
            readyToSend: "بھیجنے کے لیے تیار",
            clickToSelect: "شیئر کرنے کے لیے تصویر منتخب کرنے کے لیے کلک کریں",
            uploaded: "اپ لوڈ ہو گئی",
            uploading: "اپ لوڈ ہو رہی ہے...",
            sendImage: "تصویر بھیجیں",
            failedTitle: "اپ لوڈ ناکام",
            failedDescription: "آپ کی تصویر اپ لوڈ کرنے میں خرابی آئی۔"
        },
        imageModal: {
            units: ["بائٹس", "KB", "MB", "GB"],
            zeroBytes: "0 بائٹس"
        },
        groupImageList: {
            bytes: " بائٹس",
            you: "آپ",
            image: "تصویر"
        },
        groupHeader: {
            namePlaceholder: "گروپ کا نام درج کریں",
            leave: "چھوڑیں"
        },
        groupStats: {
            namePlaceholder: "گروپ کا نام درج کریں",
            created: "بنایا گیا",
            recently: "حال ہی میں"
        },
        shareCode: {
            shareAccess: "رسائی شیئر کریں",
            title: "گروپ رسائی شیئر کریں",
            description: "دوسروں کو آپ کے گروپ میں شامل ہونے کے لیے گروپ کوڈ شیئر کریں۔",
            groupCode: "گروپ کوڈ",
            copied: "کلپ بورڈ پر کاپی ہو گیا!",
            tip: "ٹپ:",
            tipText: "یہ کوڈ دوستوں کے ساتھ شیئر کریں تاکہ وہ شامل ہو کر ایک ساتھ تصاویر شیئر کرنا شروع کر سکیں!"
        },
        joinGroup: {
            successTitle: "گروپ میں کامیابی سے شامل ہو گئے!",
            successDescription: "گروپ روم میں خوش آمدید۔",
            failedTitle: "گروپ میں شامل ہونے میں ناکام",
            failedDescription: "غلط اسناد یا گروپ نہیں ملا۔",
            errorTitle: "خرابی",
            errorDescription: "گروپ میں شامل ہونے میں ناکام۔ براہ کرم دوبارہ کوشش کریں۔"
        },
        createGroup: {
            tryAgain: "براہ کرم دوبارہ کوشش کریں۔",
            failedDescription: "گروپ بنانے میں ناکام۔ براہ کرم دوبارہ کوشش کریں۔",
            copiedDescription: "گروپ {type} کلپ بورڈ پر کاپی کر دیا گیا ہے۔"
        }
    }
}

export const faGroup = {
    // صفحه اصلی گروه
    main: {
        title: "اشتراک‌گذاری تصاویر در گروه‌های خصوصی",
        subtitle: "یک گروه خصوصی امن با کد و رمز عبور ایجاد کنید، سپس تصاویر را با دوستان خود به اشتراک بگذارید.",
        welcome: "خوش آمدید،",
        loading: "در حال بارگذاری..."
    },

    // کارت‌های ایجاد/پیوستن به گروه
    cards: {
        create: {
            title: "ایجاد گروه",
            description: "یک گروه امن جدید برای اشتراک‌گذاری تصاویر شروع کنید",
            button: "ایجاد گروه"
        },
        join: {
            title: "پیوستن به گروه",
            description: "کد و رمز عبور را وارد کنید تا به گروه موجود بپیوندید",
            button: "پیوستن به گروه"
        }
    },

    // بخش گروه‌های شما
    groups: {
        title: "گروه‌های شما",
        subtitle: "برای ادامه اشتراک‌گذاری تصاویر روی هر گروهی کلیک کنید",
        noGroups: "هنوز گروهی وجود ندارد. برای شروع اولین گروه خود را ایجاد کنید یا بپیوندید.",
        groupRoom: "اتاق گروه",
        openChat: "باز کردن گفتگو",
        remove: "حذف گروه",
        removeConfirm: {
            title: "حذف گروه",
            description: "آیا مطمئن هستید که می‌خواهید این گروه را از فهرست خود حذف کنید؟ همیشه می‌توانید بعداً با استفاده از کد گروه و رمز عبور دوباره بپیوندید.",
            cancel: "لغو",
            confirm: "حذف"
        },
        removed: {
            title: "گروه حذف شد",
            description: "گروه از فهرست شما حذف شده است."
        }
    },

    // هدر گروه
    header: {
        members: "اعضا",
        images: "تصاویر",
        upload: "بارگذاری",
        search: "جستجوی تصاویر یا کاربران...",
        groupDashboard: "داشبورد گروه"
    },

    // داشبورد گروه
    dashboard: {
        loadingGroup: "در حال بارگذاری گروه...",
        invalidGroup: "گروه نامعتبر یا دسترسی رد شد",
        failedToLoad: "بارگذاری گروه ناموفق بود. در حال هدایت به صفحه اصلی...",
        noImages: "تصاویر به اشتراک گذاشته شده در گفتگو اینجا نمایش داده می‌شوند"
    },

    // نمای گالری
    gallery: {
        searchPlaceholder: "جستجوی تصاویر یا کاربران...",
        noImagesMatch: "هیچ تصویری با جستجوی شما مطابقت ندارد",
        viewModes: {
            grid: "نمای شبکه‌ای",
            list: "نمای فهرستی"
        }
    },

    // نوار کناری اطلاعات گروه
    info: {
        title: "اطلاعات گروه",
        members: "اعضا",
        groupCode: "کد گروه",
        noMembers: "عضوی یافت نشد",
        joined: "پیوست"
    },

    // اقدامات
    actions: {
        create: "ایجاد",
        join: "پیوستن",
        cancel: "لغو",
        save: "ذخیره",
        update: "به‌روزرسانی",
        delete: "حذف",
        rename: "تغییر نام",
        close: "بستن",
        back: "بازگشت",
        download: "دانلود"
    },

    // عملیات فایل
    file: {
        download: "دانلود",
        view: "مشاهده",
        delete: "حذف",
        share: "اشتراک‌گذاری",
        size: "اندازه فایل",
        type: "نوع",
        uploadedBy: "بارگذاری شده توسط"
    },

    // پیام‌های وضعیت
    status: {
        uploading: "در حال بارگذاری...",
        updating: "در حال به‌روزرسانی...",
        loading: "در حال بارگذاری...",
        success: "موفق",
        error: "خطا"
    },

    // مودال‌ها
    modals: {
        createGroup: {
            title: "ایجاد گروه جدید",
            titleSuccess: "گروه با موفقیت ایجاد شد!",
            description: "یک گروه خصوصی امن برای اشتراک‌گذاری تصاویر با دوستان ایجاد کنید.",
            descriptionSuccess: "این اطلاعات ورود را با دیگران به اشتراک بگذارید تا بتوانند به گروه شما بپیوندند.",
            nameLabel: "نام گروه",
            namePlaceholder: "نام گروه را وارد کنید",
            passwordLabel: "رمز عبور",
            passwordPlaceholder: "رمز عبور گروه را وارد کنید",
            creating: "در حال ایجاد...",
            create: "ایجاد گروه",
            successTitle: "گروه با موفقیت ایجاد شد!",
            successDescription: "کد و رمز عبور را با دیگران به اشتراک بگذارید تا بتوانند بپیوندند.",
            groupCode: "کد گروه",
            password: "رمز عبور",
            important: "مهم:",
            shareNote: "هم کد و هم رمز عبور برای پیوستن به گروه لازم هستند. مطمئن شوید که هر دو را با دوستانتان به اشتراک گذاشته‌اید.",
            enterGroup: "ورود به گروه",
            copied: "کپی شد!"
        },
        joinGroup: {
            title: "پیوستن به گروه موجود",
            description: "در حال پیوستن به عنوان {username}. کد گروه و رمز عبور را برای پیوستن وارد کنید.",
            codeLabel: "کد گروه",
            codePlaceholder: "کد ۶ حرفی گروه را وارد کنید",
            passwordLabel: "رمز عبور",
            passwordPlaceholder: "رمز عبور گروه را وارد کنید",
            cancel: "لغو",
            joining: "در حال پیوستن...",
            join: "پیوستن به گروه"
        },
        upload: {
            title: "بارگذاری تصویر به گروه",
            description: "تصاویری را برای اشتراک‌گذاری با گروه انتخاب کنید.",
            click: "برای انتخاب تصویر کلیک کنید",
            tap: "برای انتخاب تصویر لمس کنید",
            format: "PNG، JPG، GIF تا ۶۰ مگابایت",
            share: "به عنوان {username} به اشتراک گذاشته می‌شود",
            uploaded: "بارگذاری شد",
            choose: "انتخاب دیگری",
            change: "تغییر تصویر",
            uploading: "در حال بارگذاری",
            upload: "بارگذاری تصاویر",
            shareImg: "اشتراک‌گذاری تصویر",
            sharee: "اشتراک‌گذاری",
        },
        groupList: {
            noShared: "هنوز تصویری به اشتراک گذاشته نشده",
            noSharedDesc: "یک تصویر بارگذاری کنید تا شروع کنید",
            image: "تصویر",
            user: "کاربر",
            date: "تاریخ",
            size: "اندازه",
            actions: "اقدامات",
            shared: "تصاویر به اشتراک گذاشته شده",
            list: "فهرست",
            grid: "شبکه",
        },
        image: {
            shared: "به اشتراک گذاشته شده توسط",
            download: "دانلود",
        },
        share: {
            title: "اشتراک‌گذاری گروه",
            description: "این کد گروه و رمز عبور را با دیگران به اشتراک بگذارید تا بتوانند بپیوندند.",
            groupCode: "کد گروه",
            password: "رمز عبور",
            copyCode: "کپی کد",
            copyPassword: "کپی رمز عبور",
            copied: "کپی شد!",
            shareInstructions: "این جزئیات را برای دوستانتان بفرستید تا بتوانند به گروه شما بپیوندند."
        },
        authRequired: {
            title: "وارد شوید یا به عنوان مهمان ادامه دهید",
            description: "اتاق‌های گروه حداقل به ورود مهمان نیاز دارند. فقط با نام کاربری PikDB به عنوان مهمان ادامه دهید (۵۰ مگابایت اشتراکی) یا برای اشتراک‌گذاری نامحدود با حساب کامل وارد شوید.",
            authButton: "ادامه با احراز هویت",
            guestButton: "ادامه به عنوان مهمان",
            redirecting: "در حال هدایت...",
            close: "بازگشت"
        },
        completeProfile: {
            title: "پروفایل خود را تکمیل کنید",
            description: "یک نام کاربری برای اتاق گروه انتخاب کنید. دیگران شما را اینگونه می‌بینند.",
            nameLabel: "نام کاربری",
            namePlaceholder: "نام کاربری خود را وارد کنید",
            continue: "ادامه",
            wait: "لطفاً صبر کنید...",
        },
        groupBlocked: {
            title: "دسترسی گروه محدود شده",
            description: "دسترسی شما به اتاق گروه به دلیل نقض سیاست محدود شده است. اگر فکر می‌کنید این اشتباه است، لطفاً با تیم پشتیبانی ما تماس بگیرید.",
            contactSupport: "تماس با پشتیبانی",
            goBack: "بازگشت"
        }
    },

    // رشته‌های اضافی برای اجزای اتاق گروه
    extra: {
        groupsList: {
            codeCopied: "کد کپی شد!",
            codeCopiedDesc: "کد گروه در کلیپ‌بورد کپی شده است.",
            groupCode: "کد گروه"
        },
        groupUploader: {
            fileTooLarge: "فایل خیلی بزرگ است",
            fileTooLargeDesc: "لطفاً تصویری کمتر از ۶۰ مگابایت انتخاب کنید.",
            successTitle: "تصویر با موفقیت بارگذاری شد!",
            successDescription: "{name} با گروه به اشتراک گذاشته شد.",
            failedTitle: "بارگذاری ناموفق",
            failedDescription: "هنگام بارگذاری تصویر شما خطایی رخ داد."
        },
        imageUploader: {
            fileTooLarge: "فایل خیلی بزرگ است",
            fileTooLargeDesc: "لطفاً تصویری کمتر از ۶۰ مگابایت انتخاب کنید.",
            readyToSend: "آماده ارسال",
            clickToSelect: "برای انتخاب تصویر جهت اشتراک‌گذاری کلیک کنید",
            uploaded: "بارگذاری شد",
            uploading: "در حال بارگذاری...",
            sendImage: "ارسال تصویر",
            failedTitle: "بارگذاری ناموفق",
            failedDescription: "هنگام بارگذاری تصویر شما خطایی رخ داد."
        },
        imageModal: {
            units: ["بایت", "KB", "MB", "GB"],
            zeroBytes: "۰ بایت"
        },
        groupImageList: {
            bytes: " بایت",
            you: "شما",
            image: "تصویر"
        },
        groupHeader: {
            namePlaceholder: "نام گروه را وارد کنید",
            leave: "ترک"
        },
        groupStats: {
            namePlaceholder: "نام گروه را وارد کنید",
            created: "ایجاد شده",
            recently: "اخیراً"
        },
        shareCode: {
            shareAccess: "اشتراک‌گذاری دسترسی",
            title: "اشتراک‌گذاری دسترسی گروه",
            description: "کد گروه را با دیگران به اشتراک بگذارید تا بتوانند به گروه شما بپیوندند.",
            groupCode: "کد گروه",
            copied: "در کلیپ‌بورد کپی شد!",
            tip: "نکته:",
            tipText: "این کد را با دوستانتان به اشتراک بگذارید تا بتوانند بپیوندند و با هم تصاویر را به اشتراک بگذارند!"
        },
        joinGroup: {
            successTitle: "با موفقیت به گروه پیوستید!",
            successDescription: "به اتاق گروه خوش آمدید.",
            failedTitle: "پیوستن به گروه ناموفق",
            failedDescription: "اطلاعات ورود نامعتبر یا گروه یافت نشد.",
            errorTitle: "خطا",
            errorDescription: "پیوستن به گروه ناموفق. لطفاً دوباره تلاش کنید."
        },
        createGroup: {
            tryAgain: "لطفاً دوباره تلاش کنید.",
            failedDescription: "ایجاد گروه ناموفق بود. لطفاً دوباره تلاش کنید.",
            copiedDescription: "گروه {type} در کلیپ‌بورد کپی شده است."
        }
    }
}

export const heGroup = {
    // דף הקבוצה הראשי
    main: {
        title: "שתפו תמונות בקבוצות פרטיות",
        subtitle: "צרו קבוצה פרטית מאובטחת עם קוד וסיסמה, ואז שתפו תמונות עם החברים שלכם.",
        welcome: "ברוכים הבאים,",
        loading: "טוען..."
    },

    // כרטיסי יצירה/הצטרפות לקבוצה
    cards: {
        create: {
            title: "צרו קבוצה",
            description: "התחילו קבוצה מאובטחת חדשה לשיתוף תמונות",
            button: "צרו קבוצה"
        },
        join: {
            title: "הצטרפו לקבוצה",
            description: "הזינו קוד וסיסמה כדי להצטרף לקבוצה קיימת",
            button: "הצטרפו לקבוצה"
        }
    },

    // מדור הקבוצות שלכם
    groups: {
        title: "הקבוצות שלכם",
        subtitle: "לחצו על כל קבוצה כדי להמשיך לשתף תמונות",
        noGroups: "אין עדיין קבוצות. צרו או הצטרפו לקבוצה הראשונה שלכם כדי להתחיל.",
        groupRoom: "חדר הקבוצה",
        openChat: "פתחו צ'אט",
        remove: "הסירו קבוצה",
        removeConfirm: {
            title: "הסירו קבוצה",
            description: "האם אתם בטוחים שברצונכם להסיר קבוצה זו מהרשימה שלכם? תמיד תוכלו להצטרף מחדש מאוחר יותר באמצעות קוד הקבוצה והסיסמה.",
            cancel: "ביטול",
            confirm: "הסר"
        },
        removed: {
            title: "הקבוצה הוסרה",
            description: "הקבוצה הוסרה מהרשימה שלכם."
        }
    },

    // כותרת הקבוצה
    header: {
        members: "חברים",
        images: "תמונות",
        upload: "העלאה",
        search: "חפשו תמונות או משתמשים...",
        groupDashboard: "לוח הבקרה של הקבוצה"
    },

    // לוח הבקרה של הקבוצה
    dashboard: {
        loadingGroup: "טוען קבוצה...",
        invalidGroup: "קבוצה לא חוקית או גישה נדחתה",
        failedToLoad: "טעינת הקבוצה נכשלה. מפנה לדף הבית...",
        noImages: "תמונות ששותפו בצ'אט יופיעו כאן"
    },

    // תצוגת גלריה
    gallery: {
        searchPlaceholder: "חפשו תמונות או משתמשים...",
        noImagesMatch: "אין תמונות שתואמות לחיפוש שלכם",
        viewModes: {
            grid: "תצוגת רשת",
            list: "תצוגת רשימה"
        }
    },

    // סרגל צדדי של מידע על הקבוצה
    info: {
        title: "מידע על הקבוצה",
        members: "חברים",
        groupCode: "קוד הקבוצה",
        noMembers: "לא נמצאו חברים",
        joined: "הצטרף"
    },

    // פעולות
    actions: {
        create: "צור",
        join: "הצטרף",
        cancel: "ביטול",
        save: "שמור",
        update: "עדכן",
        delete: "מחק",
        rename: "שנה שם",
        close: "סגור",
        back: "חזרה",
        download: "הורד"
    },

    // פעולות קבצים
    file: {
        download: "הורד",
        view: "צפה",
        delete: "מחק",
        share: "שתף",
        size: "גודל הקובץ",
        type: "סוג",
        uploadedBy: "הועלה על ידי"
    },

    // הודעות סטטוס
    status: {
        uploading: "מעלה...",
        updating: "מעדכן...",
        loading: "טוען...",
        success: "הצלחה",
        error: "שגיאה"
    },

    // חלונות קופצים
    modals: {
        createGroup: {
            title: "צרו קבוצה חדשה",
            titleSuccess: "הקבוצה נוצרה בהצלחה!",
            description: "צרו קבוצה פרטית מאובטחת לשיתוף תמונות עם חברים.",
            descriptionSuccess: "שתפו פרטי התחברות אלה עם אחרים כדי שיוכלו להצטרף לקבוצה שלכם.",
            nameLabel: "שם הקבוצה",
            namePlaceholder: "הזינו שם קבוצה",
            passwordLabel: "סיסמה",
            passwordPlaceholder: "הזינו סיסמת קבוצה",
            creating: "יוצר...",
            create: "צרו קבוצה",
            successTitle: "הקבוצה נוצרה בהצלחה!",
            successDescription: "שתפו את הקוד והסיסמה עם אחרים כדי שיוכלו להצטרף.",
            groupCode: "קוד הקבוצה",
            password: "סיסמה",
            important: "חשוב:",
            shareNote: "נדרשים גם הקוד וגם הסיסמה כדי להצטרף לקבוצה. ודאו ששיתפתם את שניהם עם החברים שלכם.",
            enterGroup: "כנסו לקבוצה",
            copied: "הועתק!"
        },
        joinGroup: {
            title: "הצטרפו לקבוצה קיימת",
            description: "מצטרף כ-{username}. הזינו את קוד הקבוצה והסיסמה כדי להצטרף.",
            codeLabel: "קוד הקבוצה",
            codePlaceholder: "הזינו קוד קבוצה בן 6 תווים",
            passwordLabel: "סיסמה",
            passwordPlaceholder: "הזינו סיסמת קבוצה",
            cancel: "ביטול",
            joining: "מצטרף...",
            join: "הצטרפו לקבוצה"
        },
        upload: {
            title: "העלו תמונה לקבוצה",
            description: "בחרו תמונות לשיתוף עם הקבוצה.",
            click: "לחצו לבחירת תמונה",
            tap: "הקישו לבחירת תמונה",
            format: "PNG, JPG, GIF עד 60MB",
            share: "ישותף כ-{username}",
            uploaded: "הועלה",
            choose: "בחר אחר",
            change: "שנה תמונה",
            uploading: "מעלה",
            upload: "העלה תמונות",
            shareImg: "שתף תמונה",
            sharee: "שתף",
        },
        groupList: {
            noShared: "עדיין לא שותפו תמונות",
            noSharedDesc: "העלו תמונה כדי להתחיל",
            image: "תמונה",
            user: "משתמש",
            date: "תאריך",
            size: "גודל",
            actions: "פעולות",
            shared: "תמונות משותפות",
            list: "רשימה",
            grid: "רשת",
        },
        image: {
            shared: "שותף על ידי",
            download: "הורד",
        },
        share: {
            title: "שתפו קבוצה",
            description: "שתפו את קוד הקבוצה והסיסמה עם אחרים כדי שיוכלו להצטרף.",
            groupCode: "קוד הקבוצה",
            password: "סיסמה",
            copyCode: "העתק קוד",
            copyPassword: "העתק סיסמה",
            copied: "הועתק!",
            shareInstructions: "שלחו את הפרטים האלה לחברים כדי שיוכלו להצטרף לקבוצה שלכם."
        },
        authRequired: {
            title: "התחברו או המשיכו כאורח",
            description: "חדרי קבוצות דורשים לפחות התחברות אורח. המשיכו כאורח עם שם משתמש PikDB בלבד (50 MB משותף) או התחברו עם חשבון מלא לשיתוף ללא הגבלה.",
            authButton: "המשך עם אימות",
            guestButton: "המשך כאורח",
            redirecting: "מפנה...",
            close: "חזרה"
        },
        completeProfile: {
            title: "השלימו את הפרופיל שלכם",
            description: "בחרו שם משתמש לחדר הקבוצה. כך אחרים יראו אתכם.",
            nameLabel: "שם משתמש",
            namePlaceholder: "הזינו את שם המשתמש שלכם",
            continue: "המשך",
            wait: "אנא המתינו...",
        },
        groupBlocked: {
            title: "הגישה לקבוצה מוגבלת",
            description: "הגישה שלכם לחדר הקבוצה הוגבלה עקב הפרת מדיניות. אם אתם סבורים שזו טעות, אנא צרו קשר עם צוות התמיכה שלנו לערעור.",
            contactSupport: "צרו קשר עם התמיכה",
            goBack: "חזרה"
        }
    },

    // מחרוזות נוספות לרכיבי חדר הקבוצה
    extra: {
        groupsList: {
            codeCopied: "הקוד הועתק!",
            codeCopiedDesc: "קוד הקבוצה הועתק ללוח.",
            groupCode: "קוד הקבוצה"
        },
        groupUploader: {
            fileTooLarge: "הקובץ גדול מדי",
            fileTooLargeDesc: "אנא בחרו תמונה מתחת ל-60MB.",
            successTitle: "התמונה הועלתה בהצלחה!",
            successDescription: "{name} שותפה עם הקבוצה.",
            failedTitle: "ההעלאה נכשלה",
            failedDescription: "אירעה שגיאה בעת העלאת התמונה שלכם."
        },
        imageUploader: {
            fileTooLarge: "הקובץ גדול מדי",
            fileTooLargeDesc: "אנא בחרו תמונה מתחת ל-60MB.",
            readyToSend: "מוכן לשליחה",
            clickToSelect: "לחצו לבחירת תמונה לשיתוף",
            uploaded: "הועלה",
            uploading: "מעלה...",
            sendImage: "שלח תמונה",
            failedTitle: "ההעלאה נכשלה",
            failedDescription: "אירעה שגיאה בעת העלאת התמונה שלכם."
        },
        imageModal: {
            units: ["בתים", "KB", "MB", "GB"],
            zeroBytes: "0 בתים"
        },
        groupImageList: {
            bytes: " בתים",
            you: "אתם",
            image: "תמונה"
        },
        groupHeader: {
            namePlaceholder: "הזינו שם קבוצה",
            leave: "עזוב"
        },
        groupStats: {
            namePlaceholder: "הזינו שם קבוצה",
            created: "נוצר",
            recently: "לאחרונה"
        },
        shareCode: {
            shareAccess: "שתפו גישה",
            title: "שתפו גישת קבוצה",
            description: "שתפו את קוד הקבוצה עם אחרים כדי שיוכלו להצטרף לקבוצה שלכם.",
            groupCode: "קוד הקבוצה",
            copied: "הועתק ללוח!",
            tip: "טיפ:",
            tipText: "שתפו קוד זה עם חברים כדי שיוכלו להצטרף ולהתחיל לשתף תמונות יחד!"
        },
        joinGroup: {
            successTitle: "הצטרפתם לקבוצה בהצלחה!",
            successDescription: "ברוכים הבאים לחדר הקבוצה.",
            failedTitle: "ההצטרפות לקבוצה נכשלה",
            failedDescription: "פרטי התחברות לא חוקיים או שהקבוצה לא נמצאה.",
            errorTitle: "שגיאה",
            errorDescription: "ההצטרפות לקבוצה נכשלה. אנא נסו שוב."
        },
        createGroup: {
            tryAgain: "אנא נסו שוב.",
            failedDescription: "יצירת הקבוצה נכשלה. אנא נסו שוב.",
            copiedDescription: "הקבוצה {type} הועתקה ללוח."
        }
    }
}

export const nlGroup = {
    // Hoofdpagina van de groep
    main: {
        title: "Deel afbeeldingen in privégroepen",
        subtitle: "Maak een beveiligde privégroep aan met code en wachtwoord, en deel dan afbeeldingen met je vrienden.",
        welcome: "Welkom,",
        loading: "Laden..."
    },

    // Kaarten voor het maken/deelnemen aan groepen
    cards: {
        create: {
            title: "Groep aanmaken",
            description: "Start een nieuwe beveiligde groep voor het delen van afbeeldingen",
            button: "Groep aanmaken"
        },
        join: {
            title: "Deelnemen aan groep",
            description: "Voer code en wachtwoord in om deel te nemen aan een bestaande groep",
            button: "Deelnemen aan groep"
        }
    },

    // Sectie jouw groepen
    groups: {
        title: "Jouw groepen",
        subtitle: "Klik op een groep om afbeeldingen te blijven delen",
        noGroups: "Nog geen groepen. Maak je eerste groep aan of neem deel om te beginnen.",
        groupRoom: "Groepsruimte",
        openChat: "Chat openen",
        remove: "Groep verwijderen",
        removeConfirm: {
            title: "Groep verwijderen",
            description: "Weet je zeker dat je deze groep uit je lijst wilt verwijderen? Je kunt altijd later opnieuw deelnemen met de groepscode en het wachtwoord.",
            cancel: "Annuleren",
            confirm: "Verwijderen"
        },
        removed: {
            title: "Groep verwijderd",
            description: "De groep is uit je lijst verwijderd."
        }
    },

    // Groepskop
    header: {
        members: "leden",
        images: "afbeeldingen",
        upload: "Uploaden",
        search: "Zoek afbeeldingen of gebruikers...",
        groupDashboard: "Groepsdashboard"
    },

    // Groepsdashboard
    dashboard: {
        loadingGroup: "Groep laden...",
        invalidGroup: "Ongeldige groep of toegang geweigerd",
        failedToLoad: "Kan groep niet laden. Omleiden naar startpagina...",
        noImages: "Afbeeldingen die in de chat zijn gedeeld, verschijnen hier"
    },

    // Galerijweergave
    gallery: {
        searchPlaceholder: "Zoek afbeeldingen of gebruikers...",
        noImagesMatch: "Geen afbeeldingen komen overeen met je zoekopdracht",
        viewModes: {
            grid: "Rasterweergave",
            list: "Lijstweergave"
        }
    },

    // Zijbalk met groepsinformatie
    info: {
        title: "Groepsinformatie",
        members: "Leden",
        groupCode: "Groepscode",
        noMembers: "Geen leden gevonden",
        joined: "Deelgenomen"
    },

    // Acties
    actions: {
        create: "Aanmaken",
        join: "Deelnemen",
        cancel: "Annuleren",
        save: "Opslaan",
        update: "Bijwerken",
        delete: "Verwijderen",
        rename: "Hernoemen",
        close: "Sluiten",
        back: "Terug",
        download: "Downloaden"
    },

    // Bestandshandelingen
    file: {
        download: "Downloaden",
        view: "Bekijken",
        delete: "Verwijderen",
        share: "Delen",
        size: "Bestandsgrootte",
        type: "Type",
        uploadedBy: "Geüpload door"
    },

    // Statusberichten
    status: {
        uploading: "Uploaden...",
        updating: "Bijwerken...",
        loading: "Laden...",
        success: "Succes",
        error: "Fout"
    },

    // Modale vensters
    modals: {
        createGroup: {
            title: "Nieuwe groep aanmaken",
            titleSuccess: "Groep succesvol aangemaakt!",
            description: "Maak een beveiligde privégroep aan om afbeeldingen te delen met vrienden.",
            descriptionSuccess: "Deel deze inloggegevens met anderen zodat ze bij je groep kunnen deelnemen.",
            nameLabel: "Groepsnaam",
            namePlaceholder: "Voer groepsnaam in",
            passwordLabel: "Wachtwoord",
            passwordPlaceholder: "Voer groepswachtwoord in",
            creating: "Aanmaken...",
            create: "Groep aanmaken",
            successTitle: "Groep succesvol aangemaakt!",
            successDescription: "Deel de code en het wachtwoord met anderen zodat ze kunnen deelnemen.",
            groupCode: "Groepscode",
            password: "Wachtwoord",
            important: "Belangrijk:",
            shareNote: "Zowel de code als het wachtwoord zijn vereist om deel te nemen aan de groep. Zorg ervoor dat je beide met je vrienden deelt.",
            enterGroup: "Groep betreden",
            copied: "gekopieerd!"
        },
        joinGroup: {
            title: "Deelnemen aan bestaande groep",
            description: "Deelnemen als {username}. Voer de groepscode en het wachtwoord in om deel te nemen.",
            codeLabel: "Groepscode",
            codePlaceholder: "Voer 6-teken groepscode in",
            passwordLabel: "Wachtwoord",
            passwordPlaceholder: "Voer groepswachtwoord in",
            cancel: "Annuleren",
            joining: "Deelnemen...",
            join: "Deelnemen aan groep"
        },
        upload: {
            title: "Afbeelding uploaden naar groep",
            description: "Selecteer afbeeldingen om te delen met de groep.",
            click: "Klik om een afbeelding te selecteren",
            tap: "Tik om afbeelding te selecteren",
            format: "PNG, JPG, GIF tot 60MB",
            share: "Wordt gedeeld als {username}",
            uploaded: "geüpload",
            choose: "Kies andere",
            change: "Afbeelding wijzigen",
            uploading: "Uploaden",
            upload: "Afbeeldingen uploaden",
            shareImg: "Afbeelding delen",
            sharee: "Delen",
        },
        groupList: {
            noShared: "Nog geen afbeeldingen gedeeld",
            noSharedDesc: "Upload een afbeelding om te beginnen",
            image: "Afbeelding",
            user: "Gebruiker",
            date: "Datum",
            size: "Grootte",
            actions: "Acties",
            shared: "Gedeelde afbeeldingen",
            list: "Lijst",
            grid: "Raster",
        },
        image: {
            shared: "Gedeeld door",
            download: "Downloaden",
        },
        share: {
            title: "Groep delen",
            description: "Deel deze groepscode en het wachtwoord met anderen zodat ze kunnen deelnemen.",
            groupCode: "Groepscode",
            password: "Wachtwoord",
            copyCode: "Code kopiëren",
            copyPassword: "Wachtwoord kopiëren",
            copied: "Gekopieerd!",
            shareInstructions: "Stuur deze details naar vrienden zodat ze bij je groep kunnen deelnemen."
        },
        authRequired: {
            title: "Inloggen of doorgaan als gast",
            description: "Groepsruimtes vereisen minimaal een gastlogin. Ga verder als gast met alleen een PikDB-gebruikersnaam (50 MB gedeeld) of log in met een volledig account voor onbeperkt delen.",
            authButton: "Doorgaan met authenticatie",
            guestButton: "Doorgaan als gast",
            redirecting: "Omleiden...",
            close: "Terug"
        },
        completeProfile: {
            title: "Vul je profiel in",
            description: "Kies een gebruikersnaam voor de Groepsruimte. Zo zullen anderen je zien.",
            nameLabel: "Gebruikersnaam",
            namePlaceholder: "Voer je gebruikersnaam in",
            continue: "Doorgaan",
            wait: "Even geduld...",
        },
        groupBlocked: {
            title: "Groepstoegang beperkt",
            description: "Je toegang tot de Groepsruimte is beperkt vanwege een beleidsschending. Als je denkt dat dit een fout is, neem dan contact op met ons ondersteuningsteam om in beroep te gaan.",
            contactSupport: "Contact opnemen met ondersteuning",
            goBack: "Terug"
        }
    },

    // Extra tekenreeksen voor groepsruimtecomponenten
    extra: {
        groupsList: {
            codeCopied: "Code gekopieerd!",
            codeCopiedDesc: "Groepscode is naar het klembord gekopieerd.",
            groupCode: "Groepscode"
        },
        groupUploader: {
            fileTooLarge: "Bestand te groot",
            fileTooLargeDesc: "Selecteer een afbeelding van minder dan 60MB.",
            successTitle: "Afbeelding succesvol geüpload!",
            successDescription: "{name} is gedeeld met de groep.",
            failedTitle: "Upload mislukt",
            failedDescription: "Er is een fout opgetreden bij het uploaden van je afbeelding."
        },
        imageUploader: {
            fileTooLarge: "Bestand te groot",
            fileTooLargeDesc: "Selecteer een afbeelding van minder dan 60MB.",
            readyToSend: "Klaar om te verzenden",
            clickToSelect: "Klik om een afbeelding te selecteren om te delen",
            uploaded: "geüpload",
            uploading: "Uploaden...",
            sendImage: "Afbeelding verzenden",
            failedTitle: "Upload mislukt",
            failedDescription: "Er is een fout opgetreden bij het uploaden van je afbeelding."
        },
        imageModal: {
            units: ["Bytes", "KB", "MB", "GB"],
            zeroBytes: "0 Bytes"
        },
        groupImageList: {
            bytes: " bytes",
            you: "Jij",
            image: "Afbeelding"
        },
        groupHeader: {
            namePlaceholder: "Voer groepsnaam in",
            leave: "Verlaten"
        },
        groupStats: {
            namePlaceholder: "Voer groepsnaam in",
            created: "Aangemaakt",
            recently: "recent"
        },
        shareCode: {
            shareAccess: "Toegang delen",
            title: "Groepstoegang delen",
            description: "Deel de groepscode met anderen zodat ze bij je groep kunnen deelnemen.",
            groupCode: "Groepscode",
            copied: "Gekopieerd naar klembord!",
            tip: "Tip:",
            tipText: "Deel deze code met vrienden zodat ze kunnen deelnemen en samen afbeeldingen kunnen delen!"
        },
        joinGroup: {
            successTitle: "Succesvol deelgenomen aan de groep!",
            successDescription: "Welkom in de groepsruimte.",
            failedTitle: "Kan niet deelnemen aan de groep",
            failedDescription: "Ongeldige inloggegevens of groep niet gevonden.",
            errorTitle: "Fout",
            errorDescription: "Kan niet deelnemen aan de groep. Probeer het opnieuw."
        },
        createGroup: {
            tryAgain: "Probeer het opnieuw.",
            failedDescription: "Kan groep niet aanmaken. Probeer het opnieuw.",
            copiedDescription: "Groep {type} is naar het klembord gekopieerd."
        }
    }
}

export const fiGroup = {
    // Pääryhmäsivu
    main: {
        title: "Jaa kuvia yksityisissä ryhmissä",
        subtitle: "Luo turvallinen yksityinen ryhmä koodilla ja salasanalla, ja jaa sitten kuvia ystäviesi kanssa.",
        welcome: "Tervetuloa,",
        loading: "Ladataan..."
    },

    // Ryhmän luomis/liittymiskortit
    cards: {
        create: {
            title: "Luo ryhmä",
            description: "Aloita uusi turvallinen ryhmä kuvien jakamiseen",
            button: "Luo ryhmä"
        },
        join: {
            title: "Liity ryhmään",
            description: "Syötä koodi ja salasana liittyäksesi olemassa olevaan ryhmään",
            button: "Liity ryhmään"
        }
    },

    // Ryhmäsi-osio
    groups: {
        title: "Ryhmäsi",
        subtitle: "Napsauta mitä tahansa ryhmää jatkaaksesi kuvien jakamista",
        noGroups: "Ei vielä ryhmiä. Luo tai liity ensimmäiseen ryhmääsi aloittaaksesi.",
        groupRoom: "Ryhmähuone",
        openChat: "Avaa keskustelu",
        remove: "Poista ryhmä",
        removeConfirm: {
            title: "Poista ryhmä",
            description: "Haluatko varmasti poistaa tämän ryhmän listaltasi? Voit aina liittyä uudelleen myöhemmin ryhmäkoodilla ja salasanalla.",
            cancel: "Peruuta",
            confirm: "Poista"
        },
        removed: {
            title: "Ryhmä poistettu",
            description: "Ryhmä on poistettu listaltasi."
        }
    },

    // Ryhmän otsikko
    header: {
        members: "jäsentä",
        images: "kuvaa",
        upload: "Lataa",
        search: "Hae kuvia tai käyttäjiä...",
        groupDashboard: "Ryhmän hallintapaneeli"
    },

    // Ryhmän hallintapaneeli
    dashboard: {
        loadingGroup: "Ladataan ryhmää...",
        invalidGroup: "Virheellinen ryhmä tai pääsy evätty",
        failedToLoad: "Ryhmän lataus epäonnistui. Ohjataan etusivulle...",
        noImages: "Keskustelussa jaetut kuvat näkyvät täällä"
    },

    // Gallerianäkymä
    gallery: {
        searchPlaceholder: "Hae kuvia tai käyttäjiä...",
        noImagesMatch: "Hakuasi vastaavia kuvia ei löydy",
        viewModes: {
            grid: "Ruudukkonäkymä",
            list: "Listanäkymä"
        }
    },

    // Ryhmätietojen sivupalkki
    info: {
        title: "Ryhmän tiedot",
        members: "Jäsenet",
        groupCode: "Ryhmäkoodi",
        noMembers: "Jäseniä ei löytynyt",
        joined: "Liittynyt"
    },

    // Toiminnot
    actions: {
        create: "Luo",
        join: "Liity",
        cancel: "Peruuta",
        save: "Tallenna",
        update: "Päivitä",
        delete: "Poista",
        rename: "Nimeä uudelleen",
        close: "Sulje",
        back: "Takaisin",
        download: "Lataa"
    },

    // Tiedostotoiminnot
    file: {
        download: "Lataa",
        view: "Näytä",
        delete: "Poista",
        share: "Jaa",
        size: "Tiedostokoko",
        type: "Tyyppi",
        uploadedBy: "Lataaja"
    },

    // Tilaviestit
    status: {
        uploading: "Ladataan...",
        updating: "Päivitetään...",
        loading: "Ladataan...",
        success: "Onnistui",
        error: "Virhe"
    },

    // Modaalit
    modals: {
        createGroup: {
            title: "Luo uusi ryhmä",
            titleSuccess: "Ryhmä luotu onnistuneesti!",
            description: "Luo turvallinen yksityinen ryhmä kuvien jakamiseen ystävien kanssa.",
            descriptionSuccess: "Jaa nämä tunnistetiedot muille, jotta he voivat liittyä ryhmääsi.",
            nameLabel: "Ryhmän nimi",
            namePlaceholder: "Syötä ryhmän nimi",
            passwordLabel: "Salasana",
            passwordPlaceholder: "Syötä ryhmän salasana",
            creating: "Luodaan...",
            create: "Luo ryhmä",
            successTitle: "Ryhmä luotu onnistuneesti!",
            successDescription: "Jaa koodi ja salasana muille, jotta he voivat liittyä.",
            groupCode: "Ryhmäkoodi",
            password: "Salasana",
            important: "Tärkeää:",
            shareNote: "Sekä koodi että salasana vaaditaan ryhmään liittymiseen. Varmista, että jaat molemmat ystäviesi kanssa.",
            enterGroup: "Siirry ryhmään",
            copied: "kopioitu!"
        },
        joinGroup: {
            title: "Liity olemassa olevaan ryhmään",
            description: "Liittymässä käyttäjänä {username}. Syötä ryhmäkoodi ja salasana liittyäksesi.",
            codeLabel: "Ryhmäkoodi",
            codePlaceholder: "Syötä 6-merkkinen ryhmäkoodi",
            passwordLabel: "Salasana",
            passwordPlaceholder: "Syötä ryhmän salasana",
            cancel: "Peruuta",
            joining: "Liitytään...",
            join: "Liity ryhmään"
        },
        upload: {
            title: "Lataa kuva ryhmään",
            description: "Valitse kuvia jaettavaksi ryhmän kanssa.",
            click: "Napsauta valitaksesi kuva",
            tap: "Napauta valitaksesi kuva",
            format: "PNG, JPG, GIF enintään 60MB",
            share: "Jaetaan käyttäjänä {username}",
            uploaded: "ladattu",
            choose: "Valitse toinen",
            change: "Vaihda kuva",
            uploading: "Ladataan",
            upload: "Lataa kuvia",
            shareImg: "Jaa kuva",
            sharee: "Jaa",
        },
        groupList: {
            noShared: "Kuvia ei ole vielä jaettu",
            noSharedDesc: "Lataa kuva aloittaaksesi",
            image: "Kuva",
            user: "Käyttäjä",
            date: "Päivämäärä",
            size: "Koko",
            actions: "Toiminnot",
            shared: "Jaetut kuvat",
            list: "Lista",
            grid: "Ruudukko",
        },
        image: {
            shared: "Jakanut",
            download: "Lataa",
        },
        share: {
            title: "Jaa ryhmä",
            description: "Jaa tämä ryhmäkoodi ja salasana muille, jotta he voivat liittyä.",
            groupCode: "Ryhmäkoodi",
            password: "Salasana",
            copyCode: "Kopioi koodi",
            copyPassword: "Kopioi salasana",
            copied: "Kopioitu!",
            shareInstructions: "Lähetä nämä tiedot ystäville, jotta he voivat liittyä ryhmääsi."
        },
        authRequired: {
            title: "Kirjaudu sisään tai jatka vieraana",
            description: "Ryhmähuoneet vaativat vähintään vieraskirjautumisen. Jatka vieraana vain PikDB-käyttäjänimellä (50 MB jaettu) tai kirjaudu sisään täydellä tilillä rajoittamattomaan jakamiseen.",
            authButton: "Jatka tunnistautumisella",
            guestButton: "Jatka vieraana",
            redirecting: "Ohjataan...",
            close: "Takaisin"
        },
        completeProfile: {
            title: "Täydennä profiilisi",
            description: "Valitse käyttäjänimi ryhmähuoneelle. Näin muut näkevät sinut.",
            nameLabel: "Käyttäjänimi",
            namePlaceholder: "Syötä käyttäjänimesi",
            continue: "Jatka",
            wait: "Odota...",
        },
        groupBlocked: {
            title: "Ryhmän käyttö rajoitettu",
            description: "Pääsysi ryhmähuoneeseen on rajoitettu käytäntörikkomuksen vuoksi. Jos uskot tämän olevan virhe, ota yhteyttä tukitiimiimme valittaaksesi.",
            contactSupport: "Ota yhteyttä tukeen",
            goBack: "Takaisin"
        }
    },

    // ylimääräiset merkkijonot ryhmähuoneen komponenteille
    extra: {
        groupsList: {
            codeCopied: "Koodi kopioitu!",
            codeCopiedDesc: "Ryhmäkoodi on kopioitu leikepöydälle.",
            groupCode: "Ryhmäkoodi"
        },
        groupUploader: {
            fileTooLarge: "Tiedosto on liian suuri",
            fileTooLargeDesc: "Valitse kuva, joka on alle 60MB.",
            successTitle: "Kuva ladattu onnistuneesti!",
            successDescription: "{name} on jaettu ryhmän kanssa.",
            failedTitle: "Lataus epäonnistui",
            failedDescription: "Kuvan lataamisessa tapahtui virhe."
        },
        imageUploader: {
            fileTooLarge: "Tiedosto on liian suuri",
            fileTooLargeDesc: "Valitse kuva, joka on alle 60MB.",
            readyToSend: "Valmis lähetettäväksi",
            clickToSelect: "Napsauta valitaksesi jaettavan kuvan",
            uploaded: "ladattu",
            uploading: "Ladataan...",
            sendImage: "Lähetä kuva",
            failedTitle: "Lataus epäonnistui",
            failedDescription: "Kuvan lataamisessa tapahtui virhe."
        },
        imageModal: {
            units: ["Tavua", "KB", "MB", "GB"],
            zeroBytes: "0 tavua"
        },
        groupImageList: {
            bytes: " tavua",
            you: "Sinä",
            image: "Kuva"
        },
        groupHeader: {
            namePlaceholder: "Syötä ryhmän nimi",
            leave: "Poistu"
        },
        groupStats: {
            namePlaceholder: "Syötä ryhmän nimi",
            created: "Luotu",
            recently: " hiljattain"
        },
        shareCode: {
            shareAccess: "Jaa pääsy",
            title: "Jaa ryhmän pääsy",
            description: "Jaa ryhmäkoodi muille, jotta he voivat liittyä ryhmääsi.",
            groupCode: "Ryhmäkoodi",
            copied: "Kopioitu leikepöydälle!",
            tip: "Vinkki:",
            tipText: "Jaa tämä koodi ystävien kanssa, jotta he voivat liittyä ja alkaa jakaa kuvia yhdessä!"
        },
        joinGroup: {
            successTitle: "Liityit ryhmään onnistuneesti!",
            successDescription: "Tervetuloa ryhmähuoneeseen.",
            failedTitle: "Ryhmään liittyminen epäonnistui",
            failedDescription: "Virheelliset tunnistetiedot tai ryhmää ei löytynyt.",
            errorTitle: "Virhe",
            errorDescription: "Ryhmään liittyminen epäonnistui. Yritä uudelleen."
        },
        createGroup: {
            tryAgain: "Yritä uudelleen.",
            failedDescription: "Ryhmän luominen epäonnistui. Yritä uudelleen.",
            copiedDescription: "Ryhmä {type} on kopioitu leikepöydälle."
        }
    }
}

export const itGroup = {
    // Pagina principale del gruppo
    main: {
        title: "Condividi immagini in gruppi privati",
        subtitle: "Crea un gruppo privato sicuro con codice e password, poi condividi immagini con i tuoi amici.",
        welcome: "Benvenuto,",
        loading: "Caricamento..."
    },

    // Carte per creare/unirsi ai gruppi
    cards: {
        create: {
            title: "Crea un gruppo",
            description: "Avvia un nuovo gruppo sicuro per condividere immagini",
            button: "Crea gruppo"
        },
        join: {
            title: "Unisciti a un gruppo",
            description: "Inserisci codice e password per unirti a un gruppo esistente",
            button: "Unisciti al gruppo"
        }
    },

    // Sezione i tuoi gruppi
    groups: {
        title: "I tuoi gruppi",
        subtitle: "Clicca su qualsiasi gruppo per continuare a condividere immagini",
        noGroups: "Nessun gruppo ancora. Crea o unisciti al tuo primo gruppo per iniziare.",
        groupRoom: "Stanza del gruppo",
        openChat: "Apri chat",
        remove: "Rimuovi gruppo",
        removeConfirm: {
            title: "Rimuovi gruppo",
            description: "Sei sicuro di voler rimuovere questo gruppo dalla tua lista? Puoi sempre riunirti più tardi usando il codice e la password del gruppo.",
            cancel: "Annulla",
            confirm: "Rimuovi"
        },
        removed: {
            title: "Gruppo rimosso",
            description: "Il gruppo è stato rimosso dalla tua lista."
        }
    },

    // Intestazione del gruppo
    header: {
        members: "membri",
        images: "immagini",
        upload: "Carica",
        search: "Cerca immagini o utenti...",
        groupDashboard: "Dashboard del gruppo"
    },

    // Dashboard del gruppo
    dashboard: {
        loadingGroup: "Caricamento gruppo...",
        invalidGroup: "Gruppo non valido o accesso negato",
        failedToLoad: "Impossibile caricare il gruppo. Reindirizzamento alla home...",
        noImages: "Le immagini condivise nella chat appariranno qui"
    },

    // Vista galleria
    gallery: {
        searchPlaceholder: "Cerca immagini o utenti...",
        noImagesMatch: "Nessuna immagine corrisponde alla tua ricerca",
        viewModes: {
            grid: "Vista griglia",
            list: "Vista elenco"
        }
    },

    // Barra laterale informazioni gruppo
    info: {
        title: "Informazioni gruppo",
        members: "Membri",
        groupCode: "Codice gruppo",
        noMembers: "Nessun membro trovato",
        joined: "Iscritto"
    },

    // Azioni
    actions: {
        create: "Crea",
        join: "Unisciti",
        cancel: "Annulla",
        save: "Salva",
        update: "Aggiorna",
        delete: "Elimina",
        rename: "Rinomina",
        close: "Chiudi",
        back: "Indietro",
        download: "Scarica"
    },

    // Operazioni sui file
    file: {
        download: "Scarica",
        view: "Visualizza",
        delete: "Elimina",
        share: "Condividi",
        size: "Dimensione file",
        type: "Tipo",
        uploadedBy: "Caricato da"
    },

    // Messaggi di stato
    status: {
        uploading: "Caricamento...",
        updating: "Aggiornamento...",
        loading: "Caricamento...",
        success: "Successo",
        error: "Errore"
    },

    // Modali
    modals: {
        createGroup: {
            title: "Crea nuovo gruppo",
            titleSuccess: "Gruppo creato con successo!",
            description: "Crea un gruppo privato sicuro per condividere immagini con gli amici.",
            descriptionSuccess: "Condividi queste credenziali con altri affinché possano unirsi al tuo gruppo.",
            nameLabel: "Nome del gruppo",
            namePlaceholder: "Inserisci il nome del gruppo",
            passwordLabel: "Password",
            passwordPlaceholder: "Inserisci la password del gruppo",
            creating: "Creazione...",
            create: "Crea gruppo",
            successTitle: "Gruppo creato con successo!",
            successDescription: "Condividi il codice e la password con altri per permettere loro di unirsi.",
            groupCode: "Codice gruppo",
            password: "Password",
            important: "Importante:",
            shareNote: "Sia il codice che la password sono necessari per unirsi al gruppo. Assicurati di condividere entrambi con i tuoi amici.",
            enterGroup: "Entra nel gruppo",
            copied: "copiato!"
        },
        joinGroup: {
            title: "Unisciti a un gruppo esistente",
            description: "Unendoti come {username}. Inserisci il codice e la password del gruppo per unirti.",
            codeLabel: "Codice gruppo",
            codePlaceholder: "Inserisci il codice gruppo di 6 caratteri",
            passwordLabel: "Password",
            passwordPlaceholder: "Inserisci la password del gruppo",
            cancel: "Annulla",
            joining: "Unione...",
            join: "Unisciti al gruppo"
        },
        upload: {
            title: "Carica immagine nel gruppo",
            description: "Seleziona immagini da condividere con il gruppo.",
            click: "Clicca per selezionare un'immagine",
            tap: "Tocca per selezionare l'immagine",
            format: "PNG, JPG, GIF fino a 60MB",
            share: "Verrà condivisa come {username}",
            uploaded: "caricata",
            choose: "Scegline un'altra",
            change: "Cambia immagine",
            uploading: "Caricamento",
            upload: "Carica immagini",
            shareImg: "Condividi immagine",
            sharee: "Condividi",
        },
        groupList: {
            noShared: "Nessuna immagine ancora condivisa",
            noSharedDesc: "Carica un'immagine per iniziare",
            image: "Immagine",
            user: "Utente",
            date: "Data",
            size: "Dimensione",
            actions: "Azioni",
            shared: "Immagini condivise",
            list: "Elenco",
            grid: "Griglia",
        },
        image: {
            shared: "Condivisa da",
            download: "Scarica",
        },
        share: {
            title: "Condividi gruppo",
            description: "Condividi questo codice e password del gruppo con altri per permettere loro di unirsi.",
            groupCode: "Codice gruppo",
            password: "Password",
            copyCode: "Copia codice",
            copyPassword: "Copia password",
            copied: "Copiato!",
            shareInstructions: "Invia questi dettagli agli amici affinché possano unirsi al tuo gruppo."
        },
        authRequired: {
            title: "Accedi o continua come ospite",
            description: "Le stanze di gruppo richiedono almeno un accesso come ospite. Continua come ospite con solo un nome utente PikDB (50 MB condivisi) o accedi con un account completo per condividere senza limiti.",
            authButton: "Continua con autenticazione",
            guestButton: "Continua come ospite",
            redirecting: "Reindirizzamento...",
            close: "Torna indietro"
        },
        completeProfile: {
            title: "Completa il tuo profilo",
            description: "Scegli un nome utente per la Stanza del Gruppo. È così che gli altri ti vedranno.",
            nameLabel: "Nome utente",
            namePlaceholder: "Inserisci il tuo nome utente",
            continue: "Continua",
            wait: "Attendi...",
        },
        groupBlocked: {
            title: "Accesso al gruppo limitato",
            description: "Il tuo accesso alla Stanza del Gruppo è stato limitato a causa di una violazione della politica. Se ritieni che sia un errore, contatta il nostro team di supporto per fare ricorso.",
            contactSupport: "Contatta il supporto",
            goBack: "Torna indietro"
        }
    },

    // Stringhe extra per i componenti della stanza di gruppo
    extra: {
        groupsList: {
            codeCopied: "Codice copiato!",
            codeCopiedDesc: "Il codice del gruppo è stato copiato negli appunti.",
            groupCode: "Codice gruppo"
        },
        groupUploader: {
            fileTooLarge: "File troppo grande",
            fileTooLargeDesc: "Seleziona un'immagine inferiore a 60MB.",
            successTitle: "Immagine caricata con successo!",
            successDescription: "{name} è stata condivisa con il gruppo.",
            failedTitle: "Caricamento fallito",
            failedDescription: "Si è verificato un errore durante il caricamento della tua immagine."
        },
        imageUploader: {
            fileTooLarge: "File troppo grande",
            fileTooLargeDesc: "Seleziona un'immagine inferiore a 60MB.",
            readyToSend: "Pronto per inviare",
            clickToSelect: "Clicca per selezionare un'immagine da condividere",
            uploaded: "caricata",
            uploading: "Caricamento...",
            sendImage: "Invia immagine",
            failedTitle: "Caricamento fallito",
            failedDescription: "Si è verificato un errore durante il caricamento della tua immagine."
        },
        imageModal: {
            units: ["Byte", "KB", "MB", "GB"],
            zeroBytes: "0 Byte"
        },
        groupImageList: {
            bytes: " byte",
            you: "Tu",
            image: "Immagine"
        },
        groupHeader: {
            namePlaceholder: "Inserisci il nome del gruppo",
            leave: "Esci"
        },
        groupStats: {
            namePlaceholder: "Inserisci il nome del gruppo",
            created: "Creato",
            recently: "recentemente"
        },
        shareCode: {
            shareAccess: "Condividi accesso",
            title: "Condividi accesso al gruppo",
            description: "Condividi il codice del gruppo con altri per permettere loro di unirsi al tuo gruppo.",
            groupCode: "Codice gruppo",
            copied: "Copiato negli appunti!",
            tip: "Suggerimento:",
            tipText: "Condividi questo codice con gli amici affinché possano unirsi e iniziare a condividere immagini insieme!"
        },
        joinGroup: {
            successTitle: "Ti sei unito al gruppo con successo!",
            successDescription: "Benvenuto nella stanza del gruppo.",
            failedTitle: "Impossibile unirsi al gruppo",
            failedDescription: "Credenziali non valide o gruppo non trovato.",
            errorTitle: "Errore",
            errorDescription: "Impossibile unirsi al gruppo. Riprova."
        },
        createGroup: {
            tryAgain: "Riprova.",
            failedDescription: "Impossibile creare il gruppo. Riprova.",
            copiedDescription: "Il gruppo {type} è stato copiato negli appunti."
        }
    }
}

export const frGroup = {
    // Page principale du groupe
    main: {
        title: "Partagez des images dans des groupes privés",
        subtitle: "Créez un groupe privé sécurisé avec un code et un mot de passe, puis partagez des images avec vos amis.",
        welcome: "Bienvenue,",
        loading: "Chargement..."
    },

    // Cartes de création/rejoindre un groupe
    cards: {
        create: {
            title: "Créer un groupe",
            description: "Lancez un nouveau groupe sécurisé pour partager des images",
            button: "Créer un groupe"
        },
        join: {
            title: "Rejoindre un groupe",
            description: "Entrez le code et le mot de passe pour rejoindre un groupe existant",
            button: "Rejoindre le groupe"
        }
    },

    // Section vos groupes
    groups: {
        title: "Vos groupes",
        subtitle: "Cliquez sur un groupe pour continuer à partager des images",
        noGroups: "Aucun groupe pour l'instant. Créez ou rejoignez votre premier groupe pour commencer.",
        groupRoom: "Salle du groupe",
        openChat: "Ouvrir le chat",
        remove: "Supprimer le groupe",
        removeConfirm: {
            title: "Supprimer le groupe",
            description: "Êtes-vous sûr de vouloir supprimer ce groupe de votre liste ? Vous pourrez toujours le rejoindre plus tard avec le code et le mot de passe du groupe.",
            cancel: "Annuler",
            confirm: "Supprimer"
        },
        removed: {
            title: "Groupe supprimé",
            description: "Le groupe a été supprimé de votre liste."
        }
    },

    // En-tête du groupe
    header: {
        members: "membres",
        images: "images",
        upload: "Importer",
        search: "Rechercher des images ou des utilisateurs...",
        groupDashboard: "Tableau de bord du groupe"
    },

    // Tableau de bord du groupe
    dashboard: {
        loadingGroup: "Chargement du groupe...",
        invalidGroup: "Groupe invalide ou accès refusé",
        failedToLoad: "Échec du chargement du groupe. Redirection vers l'accueil...",
        noImages: "Les images partagées dans le chat apparaîtront ici"
    },

    // Vue galerie
    gallery: {
        searchPlaceholder: "Rechercher des images ou des utilisateurs...",
        noImagesMatch: "Aucune image ne correspond à votre recherche",
        viewModes: {
            grid: "Vue grille",
            list: "Vue liste"
        }
    },

    // Barre latérale d'informations du groupe
    info: {
        title: "Informations du groupe",
        members: "Membres",
        groupCode: "Code du groupe",
        noMembers: "Aucun membre trouvé",
        joined: "Rejoint"
    },

    // Actions
    actions: {
        create: "Créer",
        join: "Rejoindre",
        cancel: "Annuler",
        save: "Enregistrer",
        update: "Mettre à jour",
        delete: "Supprimer",
        rename: "Renommer",
        close: "Fermer",
        back: "Retour",
        download: "Télécharger"
    },

    // Opérations sur les fichiers
    file: {
        download: "Télécharger",
        view: "Voir",
        delete: "Supprimer",
        share: "Partager",
        size: "Taille du fichier",
        type: "Type",
        uploadedBy: "Importé par"
    },

    // Messages de statut
    status: {
        uploading: "Importation...",
        updating: "Mise à jour...",
        loading: "Chargement...",
        success: "Succès",
        error: "Erreur"
    },

    // Modales
    modals: {
        createGroup: {
            title: "Créer un nouveau groupe",
            titleSuccess: "Groupe créé avec succès !",
            description: "Créez un groupe privé sécurisé pour partager des images avec des amis.",
            descriptionSuccess: "Partagez ces identifiants avec d'autres personnes pour qu'elles puissent rejoindre votre groupe.",
            nameLabel: "Nom du groupe",
            namePlaceholder: "Entrez le nom du groupe",
            passwordLabel: "Mot de passe",
            passwordPlaceholder: "Entrez le mot de passe du groupe",
            creating: "Création...",
            create: "Créer le groupe",
            successTitle: "Groupe créé avec succès !",
            successDescription: "Partagez le code et le mot de passe avec d'autres pour qu'ils puissent rejoindre.",
            groupCode: "Code du groupe",
            password: "Mot de passe",
            important: "Important :",
            shareNote: "Le code et le mot de passe sont tous deux nécessaires pour rejoindre le groupe. Assurez-vous de partager les deux avec vos amis.",
            enterGroup: "Entrer dans le groupe",
            copied: "copié !"
        },
        joinGroup: {
            title: "Rejoindre un groupe existant",
            description: "Rejoindre en tant que {username}. Entrez le code et le mot de passe du groupe pour rejoindre.",
            codeLabel: "Code du groupe",
            codePlaceholder: "Entrez le code de groupe à 6 caractères",
            passwordLabel: "Mot de passe",
            passwordPlaceholder: "Entrez le mot de passe du groupe",
            cancel: "Annuler",
            joining: "Connexion...",
            join: "Rejoindre le groupe"
        },
        upload: {
            title: "Importer une image dans le groupe",
            description: "Sélectionnez des images à partager avec le groupe.",
            click: "Cliquez pour sélectionner une image",
            tap: "Appuyez pour sélectionner une image",
            format: "PNG, JPG, GIF jusqu'à 60 Mo",
            share: "Sera partagé en tant que {username}",
            uploaded: "importé",
            choose: "Choisir un autre",
            change: "Changer l'image",
            uploading: "Importation",
            upload: "Importer des images",
            shareImg: "Partager l'image",
            sharee: "Partager",
        },
        groupList: {
            noShared: "Aucune image partagée pour le moment",
            noSharedDesc: "Importez une image pour commencer",
            image: "Image",
            user: "Utilisateur",
            date: "Date",
            size: "Taille",
            actions: "Actions",
            shared: "Images partagées",
            list: "Liste",
            grid: "Grille",
        },
        image: {
            shared: "Partagé par",
            download: "Télécharger",
        },
        share: {
            title: "Partager le groupe",
            description: "Partagez ce code et mot de passe du groupe avec d'autres pour qu'ils puissent rejoindre.",
            groupCode: "Code du groupe",
            password: "Mot de passe",
            copyCode: "Copier le code",
            copyPassword: "Copier le mot de passe",
            copied: "Copié !",
            shareInstructions: "Envoyez ces informations à vos amis pour qu'ils puissent rejoindre votre groupe."
        },
        authRequired: {
            title: "Connectez-vous ou continuez en tant qu'invité",
            description: "Les salles de groupe nécessitent au moins une connexion invité. Continuez en tant qu'invité avec seulement un nom d'utilisateur PikDB (50 Mo partagés) ou connectez-vous avec un compte complet pour un partage illimité.",
            authButton: "Continuer avec l'authentification",
            guestButton: "Continuer en tant qu'invité",
            redirecting: "Redirection...",
            close: "Retour"
        },
        completeProfile: {
            title: "Complétez votre profil",
            description: "Choisissez un nom d'utilisateur pour la Salle de Groupe. C'est ainsi que les autres vous verront.",
            nameLabel: "Nom d'utilisateur",
            namePlaceholder: "Entrez votre nom d'utilisateur",
            continue: "Continuer",
            wait: "Veuillez patienter...",
        },
        groupBlocked: {
            title: "Accès au groupe restreint",
            description: "Votre accès à la Salle de Groupe a été restreint en raison d'une violation de la politique. Si vous pensez que c'est une erreur, veuillez contacter notre équipe de support pour faire appel.",
            contactSupport: "Contacter le support",
            goBack: "Retour"
        }
    },

    // Chaînes supplémentaires pour les composants de la salle de groupe
    extra: {
        groupsList: {
            codeCopied: "Code copié !",
            codeCopiedDesc: "Le code du groupe a été copié dans le presse-papiers.",
            groupCode: "Code du groupe"
        },
        groupUploader: {
            fileTooLarge: "Fichier trop volumineux",
            fileTooLargeDesc: "Veuillez sélectionner une image de moins de 60 Mo.",
            successTitle: "Image importée avec succès !",
            successDescription: "{name} a été partagé avec le groupe.",
            failedTitle: "Échec de l'importation",
            failedDescription: "Une erreur s'est produite lors de l'importation de votre image."
        },
        imageUploader: {
            fileTooLarge: "Fichier trop volumineux",
            fileTooLargeDesc: "Veuillez sélectionner une image de moins de 60 Mo.",
            readyToSend: "Prêt à envoyer",
            clickToSelect: "Cliquez pour sélectionner une image à partager",
            uploaded: "importé",
            uploading: "Importation...",
            sendImage: "Envoyer l'image",
            failedTitle: "Échec de l'importation",
            failedDescription: "Une erreur s'est produite lors de l'importation de votre image."
        },
        imageModal: {
            units: ["Octets", "Ko", "Mo", "Go"],
            zeroBytes: "0 Octets"
        },
        groupImageList: {
            bytes: " octets",
            you: "Vous",
            image: "Image"
        },
        groupHeader: {
            namePlaceholder: "Entrez le nom du groupe",
            leave: "Quitter"
        },
        groupStats: {
            namePlaceholder: "Entrez le nom du groupe",
            created: "Créé",
            recently: "récemment"
        },
        shareCode: {
            shareAccess: "Partager l'accès",
            title: "Partager l'accès au groupe",
            description: "Partagez le code du groupe avec d'autres pour qu'ils puissent rejoindre votre groupe.",
            groupCode: "Code du groupe",
            copied: "Copié dans le presse-papiers !",
            tip: "Astuce :",
            tipText: "Partagez ce code avec vos amis pour qu'ils puissent rejoindre et commencer à partager des images ensemble !"
        },
        joinGroup: {
            successTitle: "Vous avez rejoint le groupe avec succès !",
            successDescription: "Bienvenue dans la salle du groupe.",
            failedTitle: "Impossible de rejoindre le groupe",
            failedDescription: "Identifiants invalides ou groupe introuvable.",
            errorTitle: "Erreur",
            errorDescription: "Impossible de rejoindre le groupe. Veuillez réessayer."
        },
        createGroup: {
            tryAgain: "Veuillez réessayer.",
            failedDescription: "Échec de la création du groupe. Veuillez réessayer.",
            copiedDescription: "Le groupe {type} a été copié dans le presse-papiers."
        }
    }
}

export const msGroup = {
    // Halaman kumpulan utama
    main: {
        title: "Kongsi Imej dalam Kumpulan Persendirian",
        subtitle: "Cipta kumpulan persendirian yang selamat dengan kod dan kata laluan, kemudian kongsi imej dengan rakan anda.",
        welcome: "Selamat datang,",
        loading: "Memuatkan..."
    },

    // Kad cipta/sertai kumpulan
    cards: {
        create: {
            title: "Cipta Kumpulan",
            description: "Mulakan kumpulan selamat baharu untuk berkongsi imej",
            button: "Cipta Kumpulan"
        },
        join: {
            title: "Sertai Kumpulan",
            description: "Masukkan kod dan kata laluan untuk sertai kumpulan sedia ada",
            button: "Sertai Kumpulan"
        }
    },

    // Bahagian kumpulan anda
    groups: {
        title: "Kumpulan Anda",
        subtitle: "Klik mana-mana kumpulan untuk terus berkongsi imej",
        noGroups: "Tiada kumpulan lagi. Cipta atau sertai kumpulan pertama anda untuk bermula.",
        groupRoom: "Bilik Kumpulan",
        openChat: "Buka Sembang",
        remove: "Buang Kumpulan",
        removeConfirm: {
            title: "Buang Kumpulan",
            description: "Adakah anda pasti mahu buang kumpulan ini dari senarai anda? Anda boleh sertai semula pada bila-bila masa menggunakan kod kumpulan dan kata laluan.",
            cancel: "Batal",
            confirm: "Buang"
        },
        removed: {
            title: "Kumpulan telah dibuang",
            description: "Kumpulan telah dibuang dari senarai anda."
        }
    },

    // Pengepala kumpulan
    header: {
        members: "ahli",
        images: "imej",
        upload: "Muat naik",
        search: "Cari imej atau pengguna...",
        groupDashboard: "Papan Pemuka Kumpulan"
    },

    // Papan pemuka kumpulan
    dashboard: {
        loadingGroup: "Memuatkan kumpulan...",
        invalidGroup: "Kumpulan tidak sah atau akses ditolak",
        failedToLoad: "Gagal memuatkan kumpulan. Mengalihkan ke laman utama...",
        noImages: "Imej yang dikongsi dalam sembang akan muncul di sini"
    },

    // Paparan galeri
    gallery: {
        searchPlaceholder: "Cari imej atau pengguna...",
        noImagesMatch: "Tiada imej yang sepadan dengan carian anda",
        viewModes: {
            grid: "Paparan Grid",
            list: "Paparan Senarai"
        }
    },

    // Bar sisi maklumat kumpulan
    info: {
        title: "Maklumat Kumpulan",
        members: "Ahli",
        groupCode: "Kod Kumpulan",
        noMembers: "Tiada ahli dijumpai",
        joined: "Menyertai"
    },

    // Tindakan
    actions: {
        create: "Cipta",
        join: "Sertai",
        cancel: "Batal",
        save: "Simpan",
        update: "Kemas kini",
        delete: "Padam",
        rename: "Namakan semula",
        close: "Tutup",
        back: "Kembali",
        download: "Muat turun"
    },

    // Operasi fail
    file: {
        download: "Muat turun",
        view: "Lihat",
        delete: "Padam",
        share: "Kongsi",
        size: "Saiz fail",
        type: "Jenis",
        uploadedBy: "Dimuat naik oleh"
    },

    // Mesej status
    status: {
        uploading: "Memuat naik...",
        updating: "Mengemas kini...",
        loading: "Memuatkan...",
        success: "Berjaya",
        error: "Ralat"
    },

    // Modal
    modals: {
        createGroup: {
            title: "Cipta Kumpulan Baharu",
            titleSuccess: "Kumpulan Berjaya Dicipta!",
            description: "Cipta kumpulan persendirian yang selamat untuk berkongsi imej dengan rakan.",
            descriptionSuccess: "Kongsi kelayakan ini dengan orang lain supaya mereka boleh sertai kumpulan anda.",
            nameLabel: "Nama Kumpulan",
            namePlaceholder: "Masukkan nama kumpulan",
            passwordLabel: "Kata Laluan",
            passwordPlaceholder: "Masukkan kata laluan kumpulan",
            creating: "Mencipta...",
            create: "Cipta Kumpulan",
            successTitle: "Kumpulan berjaya dicipta!",
            successDescription: "Kongsi kod dan kata laluan dengan orang lain supaya mereka boleh sertai.",
            groupCode: "Kod Kumpulan",
            password: "Kata Laluan",
            important: "Penting:",
            shareNote: "Kedua-dua kod dan kata laluan diperlukan untuk sertai kumpulan. Pastikan anda kongsi kedua-duanya dengan rakan anda.",
            enterGroup: "Masuk Kumpulan",
            copied: "disalin!"
        },
        joinGroup: {
            title: "Sertai Kumpulan Sedia Ada",
            description: "Menyertai sebagai {username}. Masukkan kod dan kata laluan kumpulan untuk sertai.",
            codeLabel: "Kod Kumpulan",
            codePlaceholder: "Masukkan kod kumpulan 6 aksara",
            passwordLabel: "Kata Laluan",
            passwordPlaceholder: "Masukkan kata laluan kumpulan",
            cancel: "Batal",
            joining: "Menyertai...",
            join: "Sertai Kumpulan"
        },
        upload: {
            title: "Muat Naik Imej ke Kumpulan",
            description: "Pilih imej untuk dikongsi dengan kumpulan.",
            click: "Klik untuk pilih imej",
            tap: "Ketuk untuk pilih imej",
            format: "PNG, JPG, GIF sehingga 60MB",
            share: "Akan dikongsi sebagai {username}",
            uploaded: "dimuat naik",
            choose: "Pilih Lain",
            change: "Tukar Imej",
            uploading: "Memuat naik",
            upload: "Muat Naik Imej",
            shareImg: "Kongsi Imej",
            sharee: "Kongsi",
        },
        groupList: {
            noShared: "Tiada imej dikongsi lagi",
            noSharedDesc: "Muat naik imej untuk bermula",
            image: "Imej",
            user: "Pengguna",
            date: "Tarikh",
            size: "Saiz",
            actions: "Tindakan",
            shared: "Imej Dikongsi",
            list: "Senarai",
            grid: "Grid",
        },
        image: {
            shared: "Dikongsi oleh",
            download: "Muat turun",
        },
        share: {
            title: "Kongsi Kumpulan",
            description: "Kongsi kod dan kata laluan kumpulan ini dengan orang lain supaya mereka boleh sertai.",
            groupCode: "Kod Kumpulan",
            password: "Kata Laluan",
            copyCode: "Salin Kod",
            copyPassword: "Salin Kata Laluan",
            copied: "Disalin!",
            shareInstructions: "Hantar butiran ini kepada rakan supaya mereka boleh sertai kumpulan anda."
        },
        authRequired: {
            title: "Log masuk atau teruskan sebagai tetamu",
            description: "Bilik kumpulan memerlukan sekurang-kurangnya log masuk tetamu. Teruskan sebagai tetamu dengan nama pengguna PikDB sahaja (50 MB dikongsi) atau log masuk dengan akaun penuh untuk perkongsian tanpa had.",
            authButton: "Teruskan dengan Pengesahan",
            guestButton: "Teruskan sebagai Tetamu",
            redirecting: "Mengalihkan...",
            close: "Kembali"
        },
        completeProfile: {
            title: "Lengkapkan profil anda",
            description: "Pilih nama pengguna untuk Bilik Kumpulan.beginilah orang lain akan melihat anda.",
            nameLabel: "Nama pengguna",
            namePlaceholder: "Masukkan nama pengguna anda",
            continue: "Teruskan",
            wait: "Sila tunggu...",
        },
        groupBlocked: {
            title: "Akses Kumpulan Dihadkan",
            description: "Akses anda ke Bilik Kumpulan telah dihadkan kerana pelanggaran dasar. Jika anda percaya ini adalah kesilapan, sila hubungi pasukan sokongan kami untuk merayu.",
            contactSupport: "Hubungi Sokongan",
            goBack: "Kembali"
        }
    },

    // Rentetan tambahan untuk komponen bilik kumpulan
    extra: {
        groupsList: {
            codeCopied: "Kod disalin!",
            codeCopiedDesc: "Kod kumpulan telah disalin ke papan keratan.",
            groupCode: "Kod Kumpulan"
        },
        groupUploader: {
            fileTooLarge: "Fail terlalu besar",
            fileTooLargeDesc: "Sila pilih imej di bawah 60MB.",
            successTitle: "Imej berjaya dimuat naik!",
            successDescription: "{name} telah dikongsi dengan kumpulan.",
            failedTitle: "Muat naik gagal",
            failedDescription: "Terdapat ralat semasa memuat naik imej anda."
        },
        imageUploader: {
            fileTooLarge: "Fail terlalu besar",
            fileTooLargeDesc: "Sila pilih imej di bawah 60MB.",
            readyToSend: "Sedia untuk dihantar",
            clickToSelect: "Klik untuk pilih imej untuk dikongsi",
            uploaded: "dimuat naik",
            uploading: "Memuat naik...",
            sendImage: "Hantar Imej",
            failedTitle: "Muat naik gagal",
            failedDescription: "Terdapat ralat semasa memuat naik imej anda."
        },
        imageModal: {
            units: ["Bait", "KB", "MB", "GB"],
            zeroBytes: "0 Bait"
        },
        groupImageList: {
            bytes: " bait",
            you: "Anda",
            image: "Imej"
        },
        groupHeader: {
            namePlaceholder: "Masukkan nama kumpulan",
            leave: "Keluar"
        },
        groupStats: {
            namePlaceholder: "Masukkan nama kumpulan",
            created: "Dicipta",
            recently: "baru-baru ini"
        },
        shareCode: {
            shareAccess: "Kongsi Akses",
            title: "Kongsi Akses Kumpulan",
            description: "Kongsi kod kumpulan dengan orang lain supaya mereka boleh sertai kumpulan anda.",
            groupCode: "Kod Kumpulan",
            copied: "Disalin ke papan keratan!",
            tip: "Petua:",
            tipText: "Kongsi kod ini dengan rakan supaya mereka boleh sertai dan mula berkongsi imej bersama!"
        },
        joinGroup: {
            successTitle: "Berjaya sertai kumpulan!",
            successDescription: "Selamat datang ke bilik kumpulan.",
            failedTitle: "Gagal sertai kumpulan",
            failedDescription: "Kelayakan tidak sah atau kumpulan tidak dijumpai.",
            errorTitle: "Ralat",
            errorDescription: "Gagal sertai kumpulan. Sila cuba lagi."
        },
        createGroup: {
            tryAgain: "Sila cuba lagi.",
            failedDescription: "Gagal mencipta kumpulan. Sila cuba lagi.",
            copiedDescription: "Kumpulan {type} telah disalin ke papan keratan."
        }
    }
}

export const thGroup = {
    // หน้ากลุ่มหลัก
    main: {
        title: "แชร์รูปภาพในกลุ่มส่วนตัว",
        subtitle: "สร้างกลุ่มส่วนตัวที่ปลอดภัยด้วยรหัสและรหัสผ่าน แล้วแชร์รูปภาพกับเพื่อนของคุณ",
        welcome: "ยินดีต้อนรับ,",
        loading: "กำลังโหลด..."
    },

    // การ์ดสร้าง/เข้าร่วมกลุ่ม
    cards: {
        create: {
            title: "สร้างกลุ่ม",
            description: "เริ่มกลุ่มใหม่ที่ปลอดภัยสำหรับการแชร์รูปภาพ",
            button: "สร้างกลุ่ม"
        },
        join: {
            title: "เข้าร่วมกลุ่ม",
            description: "ป้อนรหัสและรหัสผ่านเพื่อเข้าร่วมกลุ่มที่มีอยู่",
            button: "เข้าร่วมกลุ่ม"
        }
    },

    // ส่วนกลุ่มของคุณ
    groups: {
        title: "กลุ่มของคุณ",
        subtitle: "คลิกที่กลุ่มใดก็ได้เพื่อแชร์รูปภาพต่อ",
        noGroups: "ยังไม่มีกลุ่ม สร้างหรือเข้าร่วมกลุ่มแรกของคุณเพื่อเริ่มต้น",
        groupRoom: "ห้องกลุ่ม",
        openChat: "เปิดแชท",
        remove: "ลบกลุ่ม",
        removeConfirm: {
            title: "ลบกลุ่ม",
            description: "คุณแน่ใจหรือไม่ว่าต้องการลบกลุ่มนี้ออกจากรายการของคุณ? คุณสามารถเข้าร่วมใหม่ได้ตลอดเวลาโดยใช้รหัสกลุ่มและรหัสผ่าน",
            cancel: "ยกเลิก",
            confirm: "ลบ"
        },
        removed: {
            title: "กลุ่มถูกลบแล้ว",
            description: "กลุ่มถูกลบออกจากรายการของคุณแล้ว"
        }
    },

    // ส่วนหัวกลุ่ม
    header: {
        members: "สมาชิก",
        images: "รูปภาพ",
        upload: "อัปโหลด",
        search: "ค้นหารูปภาพหรือผู้ใช้...",
        groupDashboard: "แดชบอร์ดกลุ่ม"
    },

    // แดชบอร์ดกลุ่ม
    dashboard: {
        loadingGroup: "กำลังโหลดกลุ่ม...",
        invalidGroup: "กลุ่มไม่ถูกต้องหรือถูกปฏิเสธการเข้าถึง",
        failedToLoad: "ไม่สามารถโหลดกลุ่ม กำลังเปลี่ยนเส้นทางไปหน้าหลัก...",
        noImages: "รูปภาพที่แชร์ในแชทจะปรากฏที่นี่"
    },

    // มุมมองแกลเลอรี
    gallery: {
        searchPlaceholder: "ค้นหารูปภาพหรือผู้ใช้...",
        noImagesMatch: "ไม่มีรูปภาพที่ตรงกับการค้นหาของคุณ",
        viewModes: {
            grid: "มุมมองตาราง",
            list: "มุมมองรายการ"
        }
    },

    // แถบด้านข้างข้อมูลกลุ่ม
    info: {
        title: "ข้อมูลกลุ่ม",
        members: "สมาชิก",
        groupCode: "รหัสกลุ่ม",
        noMembers: "ไม่พบสมาชิก",
        joined: "เข้าร่วมแล้ว"
    },

    // การดำเนินการ
    actions: {
        create: "สร้าง",
        join: "เข้าร่วม",
        cancel: "ยกเลิก",
        save: "บันทึก",
        update: "อัปเดต",
        delete: "ลบ",
        rename: "เปลี่ยนชื่อ",
        close: "ปิด",
        back: "กลับ",
        download: "ดาวน์โหลด"
    },

    // การดำเนินการไฟล์
    file: {
        download: "ดาวน์โหลด",
        view: "ดู",
        delete: "ลบ",
        share: "แชร์",
        size: "ขนาดไฟล์",
        type: "ประเภท",
        uploadedBy: "อัปโหลดโดย"
    },

    // ข้อความสถานะ
    status: {
        uploading: "กำลังอัปโหลด...",
        updating: "กำลังอัปเดต...",
        loading: "กำลังโหลด...",
        success: "สำเร็จ",
        error: "ข้อผิดพลาด"
    },

    // โมดัล
    modals: {
        createGroup: {
            title: "สร้างกลุ่มใหม่",
            titleSuccess: "สร้างกลุ่มสำเร็จ!",
            description: "สร้างกลุ่มส่วนตัวที่ปลอดภัยสำหรับแชร์รูปภาพกับเพื่อน",
            descriptionSuccess: "แชร์ข้อมูลรับรองเหล่านี้กับผู้อื่นเพื่อให้พวกเขาสามารถเข้าร่วมกลุ่มของคุณ",
            nameLabel: "ชื่อกลุ่ม",
            namePlaceholder: "ป้อนชื่อกลุ่ม",
            passwordLabel: "รหัสผ่าน",
            passwordPlaceholder: "ป้อนรหัสผ่านกลุ่ม",
            creating: "กำลังสร้าง...",
            create: "สร้างกลุ่ม",
            successTitle: "สร้างกลุ่มสำเร็จ!",
            successDescription: "แชร์รหัสและรหัสผ่านกับผู้อื่นเพื่อให้พวกเขาสามารถเข้าร่วม",
            groupCode: "รหัสกลุ่ม",
            password: "รหัสผ่าน",
            important: "สำคัญ:",
            shareNote: "ต้องใช้ทั้งรหัสและรหัสผ่านเพื่อเข้าร่วมกลุ่ม ตรวจสอบให้แน่ใจว่าคุณแชร์ทั้งสองอย่างกับเพื่อนของคุณ",
            enterGroup: "เข้าสู่กลุ่ม",
            copied: "คัดลอกแล้ว!"
        },
        joinGroup: {
            title: "เข้าร่วมกลุ่มที่มีอยู่",
            description: "กำลังเข้าร่วมในนาม {username} ป้อนรหัสกลุ่มและรหัสผ่านเพื่อเข้าร่วม",
            codeLabel: "รหัสกลุ่ม",
            codePlaceholder: "ป้อนรหัสกลุ่ม 6 ตัวอักษร",
            passwordLabel: "รหัสผ่าน",
            passwordPlaceholder: "ป้อนรหัสผ่านกลุ่ม",
            cancel: "ยกเลิก",
            joining: "กำลังเข้าร่วม...",
            join: "เข้าร่วมกลุ่ม"
        },
        upload: {
            title: "อัปโหลดรูปภาพไปยังกลุ่ม",
            description: "เลือกรูปภาพเพื่อแชร์กับกลุ่ม",
            click: "คลิกเพื่อเลือกรูปภาพ",
            tap: "แตะเพื่อเลือกรูปภาพ",
            format: "PNG, JPG, GIF สูงสุด 60MB",
            share: "จะแชร์ในนาม {username}",
            uploaded: "อัปโหลดแล้ว",
            choose: "เลือกอื่น",
            change: "เปลี่ยนรูปภาพ",
            uploading: "กำลังอัปโหลด",
            upload: "อัปโหลดรูปภาพ",
            shareImg: "แชร์รูปภาพ",
            sharee: "แชร์",
        },
        groupList: {
            noShared: "ยังไม่ได้แชร์รูปภาพ",
            noSharedDesc: "อัปโหลดรูปภาพเพื่อเริ่มต้น",
            image: "รูปภาพ",
            user: "ผู้ใช้",
            date: "วันที่",
            size: "ขนาด",
            actions: "การดำเนินการ",
            shared: "รูปภาพที่แชร์",
            list: "รายการ",
            grid: "ตาราง",
        },
        image: {
            shared: "แชร์โดย",
            download: "ดาวน์โหลด",
        },
        share: {
            title: "แชร์กลุ่ม",
            description: "แชร์รหัสกลุ่มและรหัสผ่านนี้กับผู้อื่นเพื่อให้พวกเขาสามารถเข้าร่วม",
            groupCode: "รหัสกลุ่ม",
            password: "รหัสผ่าน",
            copyCode: "คัดลอกรหัส",
            copyPassword: "คัดลอกรหัสผ่าน",
            copied: "คัดลอกแล้ว!",
            shareInstructions: "ส่งรายละเอียดเหล่านี้ให้เพื่อนเพื่อให้พวกเขาสามารถเข้าร่วมกลุ่มของคุณ"
        },
        authRequired: {
            title: "เข้าสู่ระบบหรือดำเนินการต่อในฐานะแขก",
            description: "ห้องกลุ่มต้องการการเข้าสู่ระบบแขกอย่างน้อยหนึ่งครั้ง ดำเนินการต่อในฐานะแขกด้วยชื่อผู้ใช้ PikDB เท่านั้น (แชร์ได้ 50 MB) หรือเข้าสู่ระบบด้วยบัญชีเต็มสำหรับการแชร์ไม่จำกัด",
            authButton: "ดำเนินการต่อด้วยการยืนยันตัวตน",
            guestButton: "ดำเนินการต่อในฐานะแขก",
            redirecting: "กำลังเปลี่ยนเส้นทาง...",
            close: "กลับไป"
        },
        completeProfile: {
            title: "กรอกโปรไฟล์ของคุณให้สมบูรณ์",
            description: "เลือกชื่อผู้ใช้สำหรับห้องกลุ่ม นี่คือวิธีที่ผู้อื่นจะมองเห็นคุณ",
            nameLabel: "ชื่อผู้ใช้",
            namePlaceholder: "ป้อนชื่อผู้ใช้ของคุณ",
            continue: "ดำเนินการต่อ",
            wait: "โปรดรอ...",
        },
        groupBlocked: {
            title: "การเข้าถึงกลุ่มถูกจำกัด",
            description: "การเข้าถึงห้องกลุ่มของคุณถูกจำกัดเนื่องจากละเมิดนโยบาย หากคุณคิดว่านี่เป็นข้อผิดพลาด โปรดติดต่อทีมสนับสนุนของเราเพื่ออุทธรณ์",
            contactSupport: "ติดต่อฝ่ายสนับสนุน",
            goBack: "กลับไป"
        }
    },

    // สตริงเพิ่มเติมสำหรับส่วนประกอบห้องกลุ่ม
    extra: {
        groupsList: {
            codeCopied: "คัดลอกรหัสแล้ว!",
            codeCopiedDesc: "รหัสกลุ่มถูกคัดลอกไปยังคลิปบอร์ดแล้ว",
            groupCode: "รหัสกลุ่ม"
        },
        groupUploader: {
            fileTooLarge: "ไฟล์ใหญ่เกินไป",
            fileTooLargeDesc: "โปรดเลือกรูปภาพที่ต่ำกว่า 60MB",
            successTitle: "อัปโหลดรูปภาพสำเร็จ!",
            successDescription: "{name} ถูกแชร์กับกลุ่มแล้ว",
            failedTitle: "อัปโหลดล้มเหลว",
            failedDescription: "เกิดข้อผิดพลาดขณะอัปโหลดรูปภาพของคุณ"
        },
        imageUploader: {
            fileTooLarge: "ไฟล์ใหญ่เกินไป",
            fileTooLargeDesc: "โปรดเลือกรูปภาพที่ต่ำกว่า 60MB",
            readyToSend: "พร้อมส่ง",
            clickToSelect: "คลิกเพื่อเลือกรูปภาพสำหรับแชร์",
            uploaded: "อัปโหลดแล้ว",
            uploading: "กำลังอัปโหลด...",
            sendImage: "ส่งรูปภาพ",
            failedTitle: "อัปโหลดล้มเหลว",
            failedDescription: "เกิดข้อผิดพลาดขณะอัปโหลดรูปภาพของคุณ"
        },
        imageModal: {
            units: ["ไบต์", "KB", "MB", "GB"],
            zeroBytes: "0 ไบต์"
        },
        groupImageList: {
            bytes: " ไบต์",
            you: "คุณ",
            image: "รูปภาพ"
        },
        groupHeader: {
            namePlaceholder: "ป้อนชื่อกลุ่ม",
            leave: "ออก"
        },
        groupStats: {
            namePlaceholder: "ป้อนชื่อกลุ่ม",
            created: "สร้างแล้ว",
            recently: "ล่าสุด"
        },
        shareCode: {
            shareAccess: "แชร์การเข้าถึง",
            title: "แชร์การเข้าถึงกลุ่ม",
            description: "แชร์รหัสกลุ่มกับผู้อื่นเพื่อให้พวกเขาสามารถเข้าร่วมกลุ่มของคุณ",
            groupCode: "รหัสกลุ่ม",
            copied: "คัดลอกไปยังคลิปบอร์ดแล้ว!",
            tip: "เคล็ดลับ:",
            tipText: "แชร์รหัสนี้กับเพื่อนเพื่อให้พวกเขาสามารถเข้าร่วมและเริ่มแชร์รูปภาพด้วยกัน!"
        },
        joinGroup: {
            successTitle: "เข้าร่วมกลุ่มสำเร็จ!",
            successDescription: "ยินดีต้อนรับสู่ห้องกลุ่ม",
            failedTitle: "ไม่สามารถเข้าร่วมกลุ่ม",
            failedDescription: "ข้อมูลรับรองไม่ถูกต้องหรือไม่พบกลุ่ม",
            errorTitle: "ข้อผิดพลาด",
            errorDescription: "ไม่สามารถเข้าร่วมกลุ่ม โปรดลองอีกครั้ง"
        },
        createGroup: {
            tryAgain: "โปรดลองอีกครั้ง",
            failedDescription: "ไม่สามารถสร้างกลุ่ม โปรดลองอีกครั้ง",
            copiedDescription: "กลุ่ม {type} ถูกคัดลอกไปยังคลิปบอร์ดแล้ว"
        }
    }
}

export const siGroup = {
    // ප්‍රධාන සමූහ පිටුව
    main: {
        title: "පෞද්ගලික සමූහ වල ඡායාරූප බෙදාගන්න",
        subtitle: "කේතයක් සහ මුරපදයක් සමඟ ආරක්ෂිත පෞද්ගලික සමූහයක් සාදන්න, ඉන්පසු ඔබේ යහලුවන් සමඟ ඡායාරූප බෙදාගන්න.",
        welcome: "සාදරයෙන් පිළිගනිමු,",
        loading: "පූරණය වෙමින්..."
    },

    // සමූහ නිර්මාණ/සම්බන්ධ වීමේ කාඩ්පත්
    cards: {
        create: {
            title: "සමූහයක් සාදන්න",
            description: "ඡායාරූප බෙදාගැනීම සඳහා නව ආරක්ෂිත සමූහයක් ආරම්භ කරන්න",
            button: "සමූහය සාදන්න"
        },
        join: {
            title: "සමූහයට සම්බන්ධ වන්න",
            description: "පවතින සමූහයකට සම්බන්ධ වීමට කේතය සහ මුරපදය ඇතුළත් කරන්න",
            button: "සමූහයට සම්බන්ධ වන්න"
        }
    },

    // ඔබේ සමූහ කොටස
    groups: {
        title: "ඔබේ සමූහ",
        subtitle: "ඡායාරූප බෙදාගැනීම දිගටම කරගෙන යාමට ඕනෑම සමූහයක් මත ක්ලික් කරන්න",
        noGroups: "තවම සමූහ නැත. ආරම්භ කිරීමට ඔබේ පළමු සමූහය සාදන්න හෝ සම්බන්ධ වන්න.",
        groupRoom: "සමූහ කාමරය",
        openChat: "සංවාදය විවෘත කරන්න",
        remove: "සමූහය ඉවත් කරන්න",
        removeConfirm: {
            title: "සමූහය ඉවත් කරන්න",
            description: "මෙම සමූහය ඔබේ ලැයිස්තුවෙන් ඉවත් කිරීමට ඔබ විශ්වාසද? සමූහ කේතය සහ මුරපදය භාවිතා කර ඔබට පසුව නැවත සම්බන්ධ විය හැකිය.",
            cancel: "අවලංගු කරන්න",
            confirm: "ඉවත් කරන්න"
        },
        removed: {
            title: "සමූහය ඉවත් කරන ලදී",
            description: "සමූහය ඔබේ ලැයිස්තුවෙන් ඉවත් කරන ලදී."
        }
    },

    // සමූහ ශීර්ෂය
    header: {
        members: "සාමාජිකයින්",
        images: "ඡායාරූප",
        upload: "උඩුගත කරන්න",
        search: "ඡායාරූප හෝ පරිශීලකයින් සොයන්න...",
        groupDashboard: "සමූහ උපකරණ පුවරුව"
    },

    // සමූහ උපකරණ පුවරුව
    dashboard: {
        loadingGroup: "සමූහය පූරණය වෙමින්...",
        invalidGroup: "අවලංගු සමූහයක් හෝ ප්‍රවේශය ප්‍රතික්ෂේප කරන ලදී",
        failedToLoad: "සමූහය පූරණය කිරීමට අසමත් විය. මුල් පිටුවට යොමු කරමින්...",
        noImages: "සංවාදයේ බෙදාගත් ඡායාරූප මෙහි දිස්වනු ඇත"
    },

    // ගැලරි දසුන
    gallery: {
        searchPlaceholder: "ඡායාරූප හෝ පරිශීලකයින් සොයන්න...",
        noImagesMatch: "ඔබේ සෙවීමට ගැලපෙන ඡායාරූප නැත",
        viewModes: {
            grid: "ජාලක දසුන",
            list: "ලැයිස්තු දසුන"
        }
    },

    // සමූහ තොරතුරු පැති තීරුව
    info: {
        title: "සමූහ තොරතුරු",
        members: "සාමාජිකයින්",
        groupCode: "සමූහ කේතය",
        noMembers: "සාමාජිකයින් හමු නොවීය",
        joined: "සම්බන්ධ විය"
    },

    // ක්‍රියා
    actions: {
        create: "සාදන්න",
        join: "සම්බන්ධ වන්න",
        cancel: "අවලංගු කරන්න",
        save: "සුරකින්න",
        update: "යාවත්කාලීන කරන්න",
        delete: "මකන්න",
        rename: "නැවත නම් කරන්න",
        close: "වසන්න",
        back: "ආපසු",
        download: "බාගත කරන්න"
    },

    // ගොනු මෙහෙයුම්
    file: {
        download: "බාගත කරන්න",
        view: "බලන්න",
        delete: "මකන්න",
        share: "බෙදාගන්න",
        size: "ගොනු ප්‍රමාණය",
        type: "වර්ගය",
        uploadedBy: "උඩුගත කළේ"
    },

    // තත්ත්ව පණිවිඩ
    status: {
        uploading: "උඩුගත වෙමින්...",
        updating: "යාවත්කාලීන වෙමින්...",
        loading: "පූරණය වෙමින්...",
        success: "සාර්ථකයි",
        error: "දෝෂය"
    },

    // මොඩල්
    modals: {
        createGroup: {
            title: "නව සමූහයක් සාදන්න",
            titleSuccess: "සමූහය සාර්ථකව සාදන ලදී!",
            description: "යහලුවන් සමඟ ඡායාරූප බෙදාගැනීම සඳහා ආරක්ෂිත පෞද්ගලික සමූහයක් සාදන්න.",
            descriptionSuccess: "වෙනත් අයට ඔබේ සමූහයට සම්බන්ධ විය හැකි වන පරිද්දෙන් මෙම අක්තපත්‍ර බෙදාගන්න.",
            nameLabel: "සමූහ නාමය",
            namePlaceholder: "සමූහ නාමය ඇතුළත් කරන්න",
            passwordLabel: "මුරපදය",
            passwordPlaceholder: "සමූහ මුරපදය ඇතුළත් කරන්න",
            creating: "සාදමින්...",
            create: "සමූහය සාදන්න",
            successTitle: "සමූහය සාර්ථකව සාදන ලදී!",
            successDescription: "වෙනත් අයට සම්බන්ධ විය හැකි වන පරිද්දෙන් කේතය සහ මුරපදය බෙදාගන්න.",
            groupCode: "සමූහ කේතය",
            password: "මුරපදය",
            important: "වැදගත්:",
            shareNote: "සමූහයට සම්බන්ධ වීමට කේතය සහ මුරපදය දෙකම අවශ්‍ය වේ. ඔබ දෙකම ඔබේ යහලුවන් සමඟ බෙදාගන්නා බව සහතික කරගන්න.",
            enterGroup: "සමූහයට ඇතුළු වන්න",
            copied: "පිටපත් කරන ලදී!"
        },
        joinGroup: {
            title: "පවතින සමූහයකට සම්බන්ධ වන්න",
            description: "{username} ලෙස සම්බන්ධ වෙමින්. සම්බන්ධ වීමට සමූහ කේතය සහ මුරපදය ඇතුළත් කරන්න.",
            codeLabel: "සමූහ කේතය",
            codePlaceholder: "අක්ෂර 6ක සමූහ කේතය ඇතුළත් කරන්න",
            passwordLabel: "මුරපදය",
            passwordPlaceholder: "සමූහ මුරපදය ඇතුළත් කරන්න",
            cancel: "අවලංගු කරන්න",
            joining: "සම්බන්ධ වෙමින්...",
            join: "සමූහයට සම්බන්ධ වන්න"
        },
        upload: {
            title: "සමූහයට ඡායාරූපයක් උඩුගත කරන්න",
            description: "සමූහය සමඟ බෙදාගැනීමට ඡායාරූප තෝරන්න.",
            click: "ඡායාරූපයක් තෝරන්නට ක්ලික් කරන්න",
            tap: "ඡායාරූපය තෝරන්නට ස්පර්ශ කරන්න",
            format: "PNG, JPG, GIF 60MB දක්වා",
            share: "{username} ලෙස බෙදාගනු ලැබේ",
            uploaded: "උඩුගත කරන ලදී",
            choose: "වෙනත් එකක් තෝරන්න",
            change: "ඡායාරූපය වෙනස් කරන්න",
            uploading: "උඩුගත වෙමින්",
            upload: "ඡායාරූප උඩුගත කරන්න",
            shareImg: "ඡායාරූපය බෙදාගන්න",
            sharee: "බෙදාගන්න",
        },
        groupList: {
            noShared: "තවම ඡායාරූප බෙදාගෙන නැත",
            noSharedDesc: "ආරම්භ කිරීමට ඡායාරූපයක් උඩුගත කරන්න",
            image: "ඡායාරූපය",
            user: "පරිශීලකයා",
            date: "දිනය",
            size: "ප්‍රමාණය",
            actions: "ක්‍රියා",
            shared: "බෙදාගත් ඡායාරූප",
            list: "ලැයිස්තුව",
            grid: "ජාලකය",
        },
        image: {
            shared: "බෙදාගත්තේ",
            download: "බාගත කරන්න",
        },
        share: {
            title: "සමූහය බෙදාගන්න",
            description: "වෙනත් අයට සම්බන්ධ විය හැකි වන පරිද්දෙන් මෙම සමූහ කේතය සහ මුරපදය බෙදාගන්න.",
            groupCode: "සමූහ කේතය",
            password: "මුරපදය",
            copyCode: "කේතය පිටපත් කරන්න",
            copyPassword: "මුරපදය පිටපත් කරන්න",
            copied: "පිටපත් කරන ලදී!",
            shareInstructions: "ඔබේ සමූහයට සම්බන්ධ විය හැකි වන පරිද්දෙන් මෙම විස්තර යහලුවන්ට යවන්න."
        },
        authRequired: {
            title: "පුරනය වන්න හෝ ආරාධිතයෙකු ලෙස ඉදිරියට යන්න",
            description: "සමූහ කාමර සඳහා අවම වශයෙන් ආරාධිත පුරනයක් අවශ්‍ය වේ. PikDB පරිශීලක නාමය පමණක් සමඟ ආරාධිතයෙකු ලෙස ඉදිරියට යන්න (50 MB බෙදාගත හැක) හෝ සීමාරහිත බෙදාගැනීම සඳහා සම්පූර්ණ ගිණුමකින් පුරනය වන්න.",
            authButton: "සත්‍යාපනය සමඟ ඉදිරියට යන්න",
            guestButton: "ආරාධිතයෙකු ලෙස ඉදිරියට යන්න",
            redirecting: "යොමු කරමින්...",
            close: "ආපසු යන්න"
        },
        completeProfile: {
            title: "ඔබේ පැතිකඩ සම්පූර්ණ කරන්න",
            description: "සමූහ කාමරය සඳහා පරිශීලක නාමයක් තෝරන්න. වෙනත් අය ඔබව දකින්නේ මෙලෙසිනි.",
            nameLabel: "පරිශීලක නාමය",
            namePlaceholder: "ඔබේ පරිශීලක නාමය ඇතුළත් කරන්න",
            continue: "ඉදිරියට යන්න",
            wait: "කරුණාකර රැඳී සිටින්න...",
        },
        groupBlocked: {
            title: "සමූහ ප්‍රවේශය සීමිතයි",
            description: "ප්‍රතිපත්ති උල්ලංඝනයක් හේතුවෙන් සමූහ කාමරයට ඔබේ ප්‍රවේශය සීමිත කර ඇත. මෙය වැරැද්දක් යැයි ඔබ විශ්වාස කරන්නේ නම්, අපේ සහාය කණ්ඩායම අමතන්න.",
            contactSupport: "සහාය අමතන්න",
            goBack: "ආපසු යන්න"
        }
    },

    // සමූහ කාමර සංරචක සඳහා අතිරේක අකුරු පෙළ
    extra: {
        groupsList: {
            codeCopied: "කේතය පිටපත් කරන ලදී!",
            codeCopiedDesc: "සමූහ කේතය ක්ලිප්බෝඩයට පිටපත් කරන ලදී.",
            groupCode: "සමූහ කේතය"
        },
        groupUploader: {
            fileTooLarge: "ගොනුව ඉතා විශාලයි",
            fileTooLargeDesc: "කරුණාකර 60MB ට අඩු ඡායාරූපයක් තෝරන්න.",
            successTitle: "ඡායාරූපය සාර්ථකව උඩුගත කරන ලදී!",
            successDescription: "{name} සමූහය සමඟ බෙදාගනු ලැබීය.",
            failedTitle: "උඩුගත කිරීම අසමත් විය",
            failedDescription: "ඔබේ ඡායාරූපය උඩුගත කිරීමේදී දෝෂයක් ඇති විය."
        },
        imageUploader: {
            fileTooLarge: "ගොනුව ඉතා විශාලයි",
            fileTooLargeDesc: "කරුණාකර 60MB ට අඩු ඡායාරූපයක් තෝරන්න.",
            readyToSend: "යැවීමට සූදානම්",
            clickToSelect: "බෙදාගැනීමට ඡායාරූපයක් තෝරන්නට ක්ලික් කරන්න",
            uploaded: "උඩුගත කරන ලදී",
            uploading: "උඩුගත වෙමින්...",
            sendImage: "ඡායාරූපය යවන්න",
            failedTitle: "උඩුගත කිරීම අසමත් විය",
            failedDescription: "ඔබේ ඡායාරූපය උඩුගත කිරීමේදී දෝෂයක් ඇති විය."
        },
        imageModal: {
            units: ["බයිට්", "KB", "MB", "GB"],
            zeroBytes: "0 බයිට්"
        },
        groupImageList: {
            bytes: " බයිට්",
            you: "ඔබ",
            image: "ඡායාරූපය"
        },
        groupHeader: {
            namePlaceholder: "සමූහ නාමය ඇතුළත් කරන්න",
            leave: "පිටවන්න"
        },
        groupStats: {
            namePlaceholder: "සමූහ නාමය ඇතුළත් කරන්න",
            created: "සාදන ලදී",
            recently: "මෑතකදී"
        },
        shareCode: {
            shareAccess: "ප්‍රවේශය බෙදාගන්න",
            title: "සමූහ ප්‍රවේශය බෙදාගන්න",
            description: "වෙනත් අයට ඔබේ සමූහයට සම්බන්ධ විය හැකි වන පරිද්දෙන් සමූහ කේතය බෙදාගන්න.",
            groupCode: "සමූහ කේතය",
            copied: "ක්ලිප්බෝඩයට පිටපත් කරන ලදී!",
            tip: "ඉඟිය:",
            tipText: "යහලුවන් සමඟ මෙම කේතය බෙදාගන්න, එවිට ඔවුන්ට සම්බන්ධ වී එකට ඡායාරූප බෙදාගැනීම ආරම්භ කළ හැක!"
        },
        joinGroup: {
            successTitle: "සමූහයට සාර්ථකව සම්බන්ධ විය!",
            successDescription: "සමූහ කාමරයට සාදරයෙන් පිළිගනිමු.",
            failedTitle: "සමූහයට සම්බන්ධ වීමට අසමත් විය",
            failedDescription: "අවලංගු අක්තපත්‍ර හෝ සමූහය හමු නොවීය.",
            errorTitle: "දෝෂය",
            errorDescription: "සමූහයට සම්බන්ධ වීමට අසමත් විය. කරුණාකර නැවත උත්සාහ කරන්න."
        },
        createGroup: {
            tryAgain: "කරුණාකර නැවත උත්සාහ කරන්න.",
            failedDescription: "සමූහය සැදීමට අසමත් විය. කරුණාකර නැවත උත්සාහ කරන්න.",
            copiedDescription: "සමූහ {type} ක්ලිප්බෝඩයට පිටපත් කරන ලදී."
        }
    }
}

const prisma = require('../prisma');
//controller functions for vehicle routes
exports.getAllVehicles = async (req, res) => {
    try {
        const vehicle = await prisma.vehicle.findMany();

        res.json({
            status: 'success',
            message: 'Vehicle retrieved successfully',
            data: vehicle,
        });
    } catch (error) {
        console.error('Error fetching vehicles:', error);
        res.status(500).json({
            status: 'error',
            message: 'Internal server error',
            error: { detail: 'Unable to fetch vehicles' },
        });
    }
};

// exports.getAllPlateNumber = async (req, res) => {
//     try {
//         const plateNumber = await prisma.plateNumber.findMany();

//         res.json({
//             status: 'success',
//             message: 'Vehicle retrieved successfully',
//             data: plateNumber,
//         });
//     } catch (error) {
//         console.error('Error fetching plateNumbers:', error);
//         res.status(500).json({
//             status: 'error',
//             message: 'Internal server error',
//             error: { detail: 'Unable to fetch plateNumbers' },
//         });
//     }
// };

exports.getPlateNumber = async (req, res) => {
    const plateNumber = parseInt(req.params.id, 10);

    if (isNaN(plateNumber)) {
        return res.status(400).json({
            status: 'error',
            message: 'Invalid plateNumber id',
        });
    }

    try {
        const plateNumber = await prisma.plate.findUnique({
            where: { id: plateNumber },
        });

        if (!plate) {
            return res.status(404).json({
                status: 'error',
                message: 'Plate not found',
            });
        }

        res.json({
            status: 'success',
            message: 'Plate retrieved successfully',
            data: plate,
        });
    } catch (error) {
        console.error('Error fetching plate:', error);
        res.status(500).json({
            status: 'error',
            message: 'Internal server error',
            error: { detail: 'Unable to fetch plate' },
        });
    }
};

exports.getVehicleById = async (req, res) => {
    const vehicleId = parseInt(req.params.id, 10);

    if (isNaN(vehicleId)) {
        return res.status(400).json({
            status: 'error',
            message: 'Invalid vehicle id',
        });
    }

    try {
        const vehicle = await prisma.vehicle.findUnique({
            where: { id: vehicleId },
        });

        if (!vehicle) {
            return res.status(404).json({
                status: 'error',
                message: 'Vehicle not found',
            });
        }

        res.json({
            status: 'success',
            message: 'Vehicle retrieved successfully',
            data: vehicle,
        });
    } catch (error) {
        console.error('Error fetching vehicle:', error);
        res.status(500).json({
            status: 'error',
            message: 'Internal server error',
            error: { detail: 'Unable to fetch vehicle' },
        });
    }
};

exports.createVehicle = async (req, res) => {
    const { plateNumber, brand, model, vehicleType, capacity } = req.body;

    if (!plateNumber) {
        return res.status(400).json({
            status: 'error',
            message: 'Invalid request body',
            error: {
                detail: 'plateNumber is required and capacity must be a number',
            },
        });
    }

    try {
        const newVehicle = await prisma.vehicle.create({
            data: {
                plateNumber,
                brand,
                model,
                vehicleType,
                capacity: capacity || null
            },
        });


        res.status(201).json({
            status: 'success',
            message: 'Vehicle created successfully',
            data: newVehicle,
        });
    } catch (error) {
        console.error('Error creating vehicle:', error);
        res.status(500).json({
            status: 'error',
            message: 'Internal server error',
            error: { detail: 'Unable to create vehicle' },
        });
    }
};

exports.updateVehicle = async (req, res) => {
    const vehicleId = parseInt(req.params.id, 10);
    const { plateNumber, brand, model, vehicleType, capacity, status } = req.body;

    if (isNaN(vehicleId)) {
        return res.status(400).json({
            status: 'error',
            message: 'Invalid vehicle id',
        });
    }

    if (!plateNumber || typeof capacity !== 'number') {
        return res.status(400).json({
            status: 'error',
            message: 'Invalid request body',
            error: {
                detail: 'plateNumber is required and capacity must be a number',
            },
        });
    }

    try {
        const updatedVehicle = await prisma.vehicle.update({
            where: { id: vehicleId },
            data: {
                plateNumber,
                brand,
                model,
                vehicleType,
                capacity: capacity || null,
                status: typeof status === 'boolean' ? status : undefined
            },
        });

        res.json({
            status: 'success',
            message: 'Vehicle updated successfully',
            data: updatedVehicle,
        });
    } catch (error) {
        console.error('Error updating vehicle:', error);

        if (error.code === 'P2025') {
            return res.status(404).json({
                status: 'error',
                message: 'Vehicle not found',
            });
        }

        res.status(500).json({
            status: 'error',
            message: 'Internal server error',
            error: { detail: 'Unable to update vehicle' },
        });
    }
};

exports.deleteVehicle = async (req, res) => {
    const vehicleId = parseInt(req.params.id, 10);

    if (isNaN(vehicleId)) {
        return res.status(400).json({
            status: 'error',
            message: 'Invalid vehicle id',
        });
    }

    try {
        const deletedVehicle = await prisma.vehicle.delete({
            where: { id: vehicleId },
        });

        res.json({
            status: 'success',
            message: 'Vehicle deleted successfully',
            data: deletedVehicle,
        });
    } catch (error) {
        console.error('Error deleting vehicle:', error);

        if (error.code === 'P2025') {
            return res.status(404).json({
                status: 'error',
                message: 'Vehicle not found',
            });
        }

        res.status(500).json({
            status: 'error',
            message: 'Internal server error',
            error: { detail: 'Unable to delete Vehicle' },
        });
    }
};

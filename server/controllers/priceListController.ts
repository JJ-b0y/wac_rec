import { Request, Response } from 'express';
import { db } from '../db/db';

export async function GETPriceList(req: Request, res: Response) {

    try {
        const sql = "SELECT * FROM rec.price_list";

        const records = await db.query(sql);
        
        res.status(200).json(records.rows);
    } catch (err) {
        console.error("Error fetching records: ", err);

        res.status(500).json({
            success: false,
            message: "Failed to fetch records",
        })
    }
};

// expected structure of the req.body in development
interface postPriceListBody {
    item: string;
    unit_price: number;
    grade?: string;
};

export async function POSTPriceList(
    req: Request<{}, {}, postPriceListBody>,
    res: Response) {

    try {
        const { item, unit_price, grade } = req.body;

        if (!item?.trim() || !unit_price) {
            return res.status(400).json({
                success: false,
                message: "item and unit price fields are required",
            })
        }

        if (unit_price <= 0) {
            return res.status(400).json({
                success: false,
                message: "Unit Price must be a positive number",
            })
        }

        if (grade !== undefined
            && grade.toUpperCase() !== "A"
            && grade.toUpperCase() !== "B"
            && grade.toUpperCase() !== "C"
        ) {
            return res.status(400).json({
                success: false,
                message: "Grade must be A, B, or C",
                grade: `${grade}`
            });
        }

        const sql = `
            INSERT INTO rec.price_list (item, unit_price, grade)
            VALUES ($1, $2, $3)
            RETURNING id, item, unit_price, grade
        `;
    
        const record = await db.query(
            sql,
            [item.trim(), unit_price, grade?.trim().toUpperCase() || null],
        );

        return res.status(201).json({
            success: true,
            message: "Item created successfully",
            newRecord: record.rows[0],
        });
    } catch (err) {
        console.error("Error creating record: ", err);

        return res.status(500).json({
            success: false,
            message: "Failed to create record",
        });
    }
};

interface putPriceListBody {
    item: string;
    unit_price: number;
    grade?: string;
};

export async function PUTPriceList(
    req: Request<{ id: string }, {}, putPriceListBody>,
    res: Response) {

    try {
        const { id } = req.params;
        const { item, unit_price, grade } = req.body;

        const recordId = Number(id);

        if (!Number.isInteger(recordId) || recordId <= 0) {
            return res.status(400).json({
                success: false,
                message: "id must be a positive number",
            });
        }

        if (!item?.trim() || !unit_price) {
            return res.status(400).json({
                success: false,
                message: "Item and Unit Price fields are required",
            })
        }

        if (unit_price <= 0) {
            return res.status(400).json({
                success: false,
                message: "Unit Price must be a positive whole number",
            });
        }

        if (grade !== undefined
            && grade.toUpperCase() !== "A"
            && grade.toUpperCase() !== "B"
            && grade.toUpperCase() !== "C"
        ) {
            return res.status(400).json({
                success: false,
                message: "Grade must be A, B, or C",
                grade: `${grade}`
            });
        }

        const sql = `
            UPDATE rec.price_list
            SET item = $1, unit_price = $2, grade = $3
            WHERE id = $4
            RETURNING id, item, unit_price, grade
        `;
    
        const record = await db.query(
            sql,
            [item.trim(), unit_price, grade?.trim().toUpperCase() || null, recordId],
        );

        if (record.rowCount === 0) {
            res.status(404).json({
                success: false,
                message: `Record ID: ${recordId} does not exist`,
            });
        }
        
        return res.status(201).json({
            success: true,
            message: `Record with ID: ${recordId} updated successfully`,
            updatedRecord: record.rows[0],
        });
    } catch (err) {
        console.error("Error updating record: ", err);

        return res.status(500).json({
            success: false,
            message: "Failed to update record",
        });
    }
};

export async function DELETEPriceList(
    req: Request<{ id: string }>,
    res: Response) {

    try {
        const { id } = req.params;

        const recordId = Number(id);

        const sql = `
            DELETE FROM rec.price_list
            WHERE id = $1
        `;
    
        const record = await db.query(
            sql,
            [recordId],
        );
        
        return res.status(200).json({
            success: true,
            message: `Item with ID: ${id} deleted successfully`,
        });
    } catch (err) {
        console.error("Error deleting record: ", err);

        return res.status(500).json({
            success: false,
            message: "Failed to delete record",
        });
    }
};

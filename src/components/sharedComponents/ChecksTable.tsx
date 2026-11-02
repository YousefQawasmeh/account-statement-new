import React, { useState } from 'react';
import { DataGrid, GridColDef, GridToolbarContainer, GridToolbarQuickFilter } from '@mui/x-data-grid';
import moment from 'moment';
import { ICheck } from '../../types.ts';
import { GalleryIcon, Gallery } from './Gallery.tsx';
import { Typography } from '@mui/material';
import { getCurrencySymbol } from '../../utils.ts';

type ChecksTableProps = {
    checks: ICheck[];
    onRowDoubleClick?: any;
    withSearch?: boolean;
};

const ChecksTable: React.FC<ChecksTableProps> = ({ checks, onRowDoubleClick, withSearch }) => {
    const [imagesToShow, setImagesToShow] = useState<any[]>([]);
    const columns: GridColDef[] = [
        {
            field: 'bank',
            headerName: 'اسم البنك',
            width: 140,
            editable: false,
            disableColumnMenu: true,
            sortable: false,
            valueFormatter(params) {
                return params.value?.name
            },
        },
        {
            field: 'checkNumber',
            headerName: 'رقم الشيك',
            width: 80,
            editable: false,
            type: 'number',
            disableColumnMenu: true,
            sortable: false,
        },
        {
            field: 'amount',
            headerName: 'المبلغ',
            width: 85,
            editable: false,
            type: 'number',
            disableColumnMenu: true,
            sortable: false,
            valueGetter: (params) => Number(params.value ?? 0),
            renderCell: (params) => <Typography variant="body2" sx={{ width: "100%", textAlign: "end" }}>{Number(params.value ?? 0)} {getCurrencySymbol(params.row.currency || "شيكل")}</Typography>
        },
        {
            field: 'dueDate',
            headerName: 'تاريخ الاستحقاق',
            width: 110,
            disableColumnMenu: true,
            sortable: false,
            valueFormatter: (params) => moment(params.value).format("YYYY-MM-DD"),
        },
        {
            field: 'notes',
            headerName: 'ملاحظات',
            width: 120,
            editable: false,
            disableColumnMenu: true,
            sortable: false,
        },
        {
            field: 'images',
            headerName: '',
            width: 50,
            disableColumnMenu: true,
            sortable: false,
            renderCell: (params) => {
                const imagesLength = params.value?.length || 0
                return imagesLength ? <GalleryIcon no={params.value?.length} hiddenNo={!imagesLength} onClick={() => { setImagesToShow(params.value) }} /> : ''
            }
        }
    ];

    return (<>
        <DataGrid
            density='compact'
            disableColumnFilter
            disableColumnMenu
            disableRowSelectionOnClick
            hideFooter
            rows={checks} columns={columns}
            sx={{ mt: "8px", }}
            onRowDoubleClick={({ row }) => onRowDoubleClick(row)}
            slots={{
                toolbar: (props) => {
                    return <>
                        <GridToolbarContainer {...props}>
                            {withSearch && <GridToolbarQuickFilter sx={{ width: '100%' }} />}
                        </GridToolbarContainer>
                    </>
                }
            }}

        />
        {imagesToShow?.length > 0 && <Gallery images={imagesToShow} onClose={() => setImagesToShow([])} />}
    </>
    );
};

export default ChecksTable;

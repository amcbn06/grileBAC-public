#include <fstream>
#include <iostream>
using namespace std;

ifstream fin("graf.in");
int n, m, a[101][101], viz[101], d[101], c[101];

int main()
{
    int x, y, start, st, dr;
    fin >> n >> m;
    for (int i = 1; i <= m; i++)
    {
        fin >> x >> y;
        a[x][y] = a[y][x] = 1;
    }
    fin >> start;

    st = dr = 1;                        // coada c[st..dr]
    c[1] = start;
    viz[start] = 1;
    d[start] = 0;
    while (st <= dr)
    {
        x = c[st++];                    // scot primul din coada
        cout << x << " ";
        for (y = 1; y <= n; y++)
        {
            if (a[x][y] == 1 && viz[y] == 0)
            {
                viz[y] = 1;
                d[y] = d[x] + 1;        // distanta in numar de muchii
                c[++dr] = y;
            }
        }
    }
    cout << "\n";
    for (int i = 1; i <= n; i++)
        if (viz[i]) cout << "d(" << start << "," << i << ")=" << d[i] << " ";
    return 0;
}
